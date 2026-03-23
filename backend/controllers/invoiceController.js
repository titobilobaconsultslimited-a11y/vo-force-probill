// Invoice Controller
const db = require("../db/queries");

// Generate unique invoice number
async function generateInvoiceNumber(companyId) {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");

  // Get last invoice number for this month
  const result = await db.getOne(
    `SELECT COUNT(*) as count FROM invoices 
     WHERE company_id = $1 AND EXTRACT(YEAR FROM created_at) = $2 
     AND EXTRACT(MONTH FROM created_at) = $3`,
    [companyId, year, parseInt(month)]
  );

  const count = (result?.count || 0) + 1;
  return `INV-${year}${month}-${String(count).padStart(4, "0")}`;
}

// Create invoice with line items and auto-generate expenses
async function createInvoice(req, res) {
  const client = await db.query("BEGIN");

  try {
    const { companyId } = req.params;
    const { clientName, clientEmail, clientAddress, items, dueDate } = req.body;

    // Validation
    if (!clientName || !items || items.length === 0) {
      await db.query("ROLLBACK");
      return res.status(400).json({
        error: "Missing required fields",
        message: "clientName and items are required",
      });
    }

    // Validate items
    let subtotal = 0;
    for (const item of items) {
      if (!item.serviceId || !item.quantity || !item.rate) {
        await db.query("ROLLBACK");
        return res.status(400).json({ error: "Invalid item data" });
      }
      subtotal += item.quantity * item.rate;
    }

    // Generate invoice number
    const invoiceNumber = await generateInvoiceNumber(companyId);

    // Create invoice
    const invoice = await db.insert(
      `INSERT INTO invoices 
       (company_id, invoice_number, client_name, client_email, client_address, 
        subtotal, tax_amount, total_amount, payment_status, due_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'PENDING', $9)
       RETURNING *`,
      [companyId, invoiceNumber, clientName, clientEmail || null, clientAddress || null, 
       subtotal, 0, subtotal, dueDate || null]
    );

    // Add line items and create auto-expenses
    const invoiceItems = [];
    for (const item of items) {
      // Get service to get cost price
      const service = await db.getOne(
        "SELECT cost_price FROM services WHERE id = $1",
        [item.serviceId]
      );

      if (!service) {
        await db.query("ROLLBACK");
        return res.status(400).json({ error: `Service ${item.serviceId} not found` });
      }

      const lineTotal = item.quantity * item.rate;
      const costTotal = item.quantity * service.cost_price;

      // Insert invoice item
      const invoiceItem = await db.insert(
        `INSERT INTO invoice_items 
         (invoice_id, service_id, quantity, rate, line_total)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [invoice.id, item.serviceId, item.quantity, item.rate, lineTotal]
      );

      // Auto-create expense for cost of goods sold
      const expense = await db.insert(
        `INSERT INTO expenses 
         (company_id, expense_type, amount, description, category, linked_invoice_id, is_auto_generated, expense_date)
         VALUES ($1, 'COGS', $2, $3, 'Cost of Goods Sold', $4, true, NOW())
         RETURNING id`,
        [companyId, costTotal, 
         `COGS - ${item.serviceName || 'Service'} - ${invoiceNumber}`, 
         invoice.id]
      );

      invoiceItem.expenseId = expense.id;
      invoiceItems.push(invoiceItem);
    }

    await db.query("COMMIT");

    res.status(201).json({
      message: "Invoice created successfully",
      data: {
        invoice,
        items: invoiceItems,
      },
    });
  } catch (error) {
    await db.query("ROLLBACK");
    console.error("Create invoice error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Get invoices for company
async function getInvoices(req, res) {
  try {
    const { companyId } = req.params;
    const { status } = req.query;

    let query = `SELECT id, invoice_number, client_name, subtotal, total_amount, 
                 payment_status, created_at 
                 FROM invoices WHERE company_id = $1`;
    const params = [companyId];

    if (status) {
      query += ` AND payment_status = $${params.length + 1}`;
      params.push(status.toUpperCase());
    }

    query += " ORDER BY created_at DESC";

    const invoices = await db.getMany(query, params);
    res.json({ data: invoices });
  } catch (error) {
    console.error("Get invoices error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Get single invoice with items
async function getInvoice(req, res) {
  try {
    const { companyId, invoiceId } = req.params;

    const invoice = await db.getOne(
      `SELECT * FROM invoices WHERE id = $1 AND company_id = $2`,
      [invoiceId, companyId]
    );

    if (!invoice) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    const items = await db.getMany(
      `SELECT ii.*, s.service_name, s.cost_price 
       FROM invoice_items ii
       LEFT JOIN services s ON ii.service_id = s.id
       WHERE ii.invoice_id = $1`,
      [invoiceId]
    );

    res.json({ data: { ...invoice, items } });
  } catch (error) {
    console.error("Get invoice error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Update payment status
async function updateInvoiceStatus(req, res) {
  try {
    const { companyId, invoiceId } = req.params;
    const { status } = req.body;

    if (!["PENDING", "PAID", "CANCELLED"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const invoice = await db.update(
      `UPDATE invoices 
       SET payment_status = $1, updated_at = NOW()
       WHERE id = $2 AND company_id = $3
       RETURNING *`,
      [status, invoiceId, companyId]
    );

    if (!invoice) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    res.json({ message: "Invoice updated", data: invoice });
  } catch (error) {
    console.error("Update invoice error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

module.exports = {
  createInvoice,
  getInvoices,
  getInvoice,
  updateInvoiceStatus,
};

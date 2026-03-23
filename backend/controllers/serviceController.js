// Services Controller
const db = require("../db/queries");

// Get all services for a company
async function getServices(req, res) {
  try {
    const { companyId } = req.params;

    const services = await db.getMany(
      `SELECT id, service_name, description, cost_price, selling_price, 
              (selling_price - cost_price) as margin, is_active, created_at
       FROM services 
       WHERE company_id = $1 AND is_active = true
       ORDER BY created_at DESC`,
      [companyId]
    );

    res.json({ data: services });
  } catch (error) {
    console.error("Get services error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Get single service
async function getService(req, res) {
  try {
    const { companyId, serviceId } = req.params;

    const service = await db.getOne(
      `SELECT * FROM services 
       WHERE id = $1 AND company_id = $2`,
      [serviceId, companyId]
    );

    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }

    res.json({ data: service });
  } catch (error) {
    console.error("Get service error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Create service
async function createService(req, res) {
  try {
    const { companyId } = req.params;
    const { serviceName, description, costPrice, sellingPrice } = req.body;

    // Validation
    if (!serviceName || !costPrice || !sellingPrice) {
      return res.status(400).json({
        error: "Missing required fields",
        message: "serviceName, costPrice, and sellingPrice are required",
      });
    }

    if (costPrice < 0 || sellingPrice < 0) {
      return res.status(400).json({ error: "Prices cannot be negative" });
    }

    if (sellingPrice < costPrice) {
      return res.status(400).json({
        error: "Invalid pricing",
        message: "Selling price must be >= cost price",
      });
    }

    const service = await db.insert(
      `INSERT INTO services 
       (company_id, service_name, description, cost_price, selling_price, is_active)
       VALUES ($1, $2, $3, $4, $5, true)
       RETURNING id, service_name, description, cost_price, selling_price,
                (selling_price - cost_price) as margin, is_active, created_at`,
      [companyId, serviceName, description || null, costPrice, sellingPrice]
    );

    res.status(201).json({ message: "Service created", data: service });
  } catch (error) {
    console.error("Create service error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Update service
async function updateService(req, res) {
  try {
    const { companyId, serviceId } = req.params;
    const { serviceName, description, costPrice, sellingPrice } = req.body;

    // Check service exists
    const existingService = await db.getOne(
      `SELECT id FROM services WHERE id = $1 AND company_id = $2`,
      [serviceId, companyId]
    );

    if (!existingService) {
      return res.status(404).json({ error: "Service not found" });
    }

    // Build update query dynamically
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (serviceName !== undefined) {
      updates.push(`service_name = $${paramCount++}`);
      values.push(serviceName);
    }
    if (description !== undefined) {
      updates.push(`description = $${paramCount++}`);
      values.push(description);
    }
    if (costPrice !== undefined) {
      updates.push(`cost_price = $${paramCount++}`);
      values.push(costPrice);
    }
    if (sellingPrice !== undefined) {
      updates.push(`selling_price = $${paramCount++}`);
      values.push(sellingPrice);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: "No fields to update" });
    }

    updates.push(`updated_at = NOW()`);
    values.push(serviceId, companyId);

    const service = await db.update(
      `UPDATE services 
       SET ${updates.join(", ")}
       WHERE id = $${paramCount++} AND company_id = $${paramCount++}
       RETURNING id, service_name, description, cost_price, selling_price,
                (selling_price - cost_price) as margin, is_active, updated_at`,
      values
    );

    res.json({ message: "Service updated", data: service });
  } catch (error) {
    console.error("Update service error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Delete service
async function deleteService(req, res) {
  try {
    const { companyId, serviceId } = req.params;

    // Soft delete (mark as inactive)
    const result = await db.update(
      `UPDATE services SET is_active = false WHERE id = $1 AND company_id = $2
       RETURNING id`,
      [serviceId, companyId]
    );

    if (!result) {
      return res.status(404).json({ error: "Service not found" });
    }

    res.json({ message: "Service deleted" });
  } catch (error) {
    console.error("Delete service error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

module.exports = {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
};

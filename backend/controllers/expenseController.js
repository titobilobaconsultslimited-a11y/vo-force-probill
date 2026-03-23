// Expense Controller
const db = require("../db/queries");

// Get expenses for company
async function getExpenses(req, res) {
  try {
    const { companyId } = req.params;
    const { category, startDate, endDate } = req.query;

    let query = `SELECT id, expense_type, amount, description, category, 
                 linked_invoice_id, is_auto_generated, expense_date, created_at
                 FROM expenses WHERE company_id = $1`;
    const params = [companyId];

    if (category) {
      query += ` AND category = $${params.length + 1}`;
      params.push(category);
    }

    if (startDate) {
      query += ` AND expense_date >= $${params.length + 1}`;
      params.push(startDate);
    }

    if (endDate) {
      query += ` AND expense_date <= $${params.length + 1}`;
      params.push(endDate);
    }

    query += " ORDER BY expense_date DESC";

    const expenses = await db.getMany(query, params);
    res.json({ data: expenses });
  } catch (error) {
    console.error("Get expenses error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Create manual expense
async function createExpense(req, res) {
  try {
    const { companyId } = req.params;
    const { expenseType, amount, description, category, expenseDate } = req.body;

    // Validation
    if (!expenseType || !amount || !category) {
      return res.status(400).json({
        error: "Missing required fields",
        message: "expenseType, amount, and category are required",
      });
    }

    if (amount <= 0) {
      return res.status(400).json({ error: "Amount must be greater than 0" });
    }

    const expense = await db.insert(
      `INSERT INTO expenses 
       (company_id, expense_type, amount, description, category, is_auto_generated, expense_date)
       VALUES ($1, $2, $3, $4, $5, false, $6)
       RETURNING *`,
      [companyId, expenseType, amount, description || null, category, expenseDate || new Date()]
    );

    res.status(201).json({ message: "Expense created", data: expense });
  } catch (error) {
    console.error("Create expense error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Get expense summary by category
async function getExpenseSummary(req, res) {
  try {
    const { companyId } = req.params;
    const { startDate, endDate } = req.query;

    let query = `SELECT category, COUNT(*) as count, SUM(amount) as total
                 FROM expenses WHERE company_id = $1`;
    const params = [companyId];

    if (startDate) {
      query += ` AND expense_date >= $${params.length + 1}`;
      params.push(startDate);
    }

    if (endDate) {
      query += ` AND expense_date <= $${params.length + 1}`;
      params.push(endDate);
    }

    query += " GROUP BY category ORDER BY total DESC";

    const summary = await db.getMany(query, params);
    res.json({ data: summary });
  } catch (error) {
    console.error("Get expense summary error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Delete expense (only manual expenses)
async function deleteExpense(req, res) {
  try {
    const { companyId, expenseId } = req.params;

    const expense = await db.getOne(
      `SELECT is_auto_generated FROM expenses WHERE id = $1 AND company_id = $2`,
      [expenseId, companyId]
    );

    if (!expense) {
      return res.status(404).json({ error: "Expense not found" });
    }

    if (expense.is_auto_generated) {
      return res.status(400).json({
        error: "Cannot delete auto-generated expenses",
        message: "Delete the associated invoice instead",
      });
    }

    await db.query("DELETE FROM expenses WHERE id = $1", [expenseId]);

    res.json({ message: "Expense deleted" });
  } catch (error) {
    console.error("Delete expense error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

module.exports = {
  getExpenses,
  createExpense,
  getExpenseSummary,
  deleteExpense,
};

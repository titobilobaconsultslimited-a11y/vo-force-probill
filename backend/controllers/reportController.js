// P&L Report Controller
const db = require("../db/queries");

// Calculate P&L for a date range
async function getProfitLossReport(req, res) {
  try {
    const { companyId } = req.params;
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        error: "Missing required parameters",
        message: "startDate and endDate are required",
      });
    }

    // Get total revenue from paid invoices
    const revenueData = await db.getOne(
      `SELECT COALESCE(SUM(total_amount), 0) as total_revenue, COUNT(*) as invoice_count
       FROM invoices 
       WHERE company_id = $1 AND payment_status = 'PAID'
       AND created_at >= $2 AND created_at <= $3`,
      [companyId, startDate, endDate]
    );

    // Get total expenses
    const expenseData = await db.getOne(
      `SELECT COALESCE(SUM(amount), 0) as total_expenses, COUNT(*) as expense_count
       FROM expenses 
       WHERE company_id = $1
       AND expense_date >= $2 AND expense_date <= $3`,
      [companyId, startDate, endDate]
    );

    // Get expenses breakdown by category
    const expenseBreakdown = await db.getMany(
      `SELECT category, SUM(amount) as amount, COUNT(*) as count
       FROM expenses 
       WHERE company_id = $1
       AND expense_date >= $2 AND expense_date <= $3
       GROUP BY category ORDER BY amount DESC`,
      [companyId, startDate, endDate]
    );

    // Get COGS specifically
    const cogsData = await db.getOne(
      `SELECT COALESCE(SUM(amount), 0) as cogs
       FROM expenses 
       WHERE company_id = $1 AND category = 'Cost of Goods Sold'
       AND expense_date >= $2 AND expense_date <= $3`,
      [companyId, startDate, endDate]
    );

    const totalRevenue = parseFloat(revenueData.total_revenue) || 0;
    const totalExpenses = parseFloat(expenseData.total_expenses) || 0;
    const cogs = parseFloat(cogsData.cogs) || 0;
    const grossProfit = totalRevenue - cogs;
    const netProfit = totalRevenue - totalExpenses;
    const profitMargin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(2) : 0;
    const grossMargin = totalRevenue > 0 ? ((grossProfit / totalRevenue) * 100).toFixed(2) : 0;

    res.json({
      data: {
        period: { startDate, endDate },
        revenue: {
          total: totalRevenue,
          invoiceCount: revenueData.invoice_count,
        },
        expenses: {
          total: totalExpenses,
          count: expenseData.expense_count,
          breakdown: expenseBreakdown,
        },
        cogs: cogs,
        grossProfit: grossProfit,
        grossMargin: `${grossMargin}%`,
        netProfit: netProfit,
        profitMargin: `${profitMargin}%`,
      },
    });
  } catch (error) {
    console.error("Get P&L report error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Get monthly breakdown
async function getMonthlyBreakdown(req, res) {
  try {
    const { companyId } = req.params;
    const { year } = req.query;

    if (!year) {
      return res.status(400).json({
        error: "Missing required parameter",
        message: "year is required",
      });
    }

    // Revenue by month
    const monthlyRevenue = await db.getMany(
      `SELECT EXTRACT(MONTH FROM created_at) as month, 
              SUM(total_amount) as revenue,
              COUNT(*) as invoice_count
       FROM invoices 
       WHERE company_id = $1 AND payment_status = 'PAID'
       AND EXTRACT(YEAR FROM created_at) = $2
       GROUP BY EXTRACT(MONTH FROM created_at)
       ORDER BY month ASC`,
      [companyId, year]
    );

    // Expenses by month
    const monthlyExpenses = await db.getMany(
      `SELECT EXTRACT(MONTH FROM expense_date) as month,
              SUM(amount) as total,
              COUNT(*) as count
       FROM expenses 
       WHERE company_id = $1 AND EXTRACT(YEAR FROM expense_date) = $2
       GROUP BY EXTRACT(MONTH FROM expense_date)
       ORDER BY month ASC`,
      [companyId, year]
    );

    // Combine data
    const months = {};
    for (let i = 1; i <= 12; i++) {
      months[i] = {
        month: i,
        revenue: 0,
        expenses: 0,
        profit: 0,
      };
    }

    monthlyRevenue.forEach((r) => {
      months[r.month].revenue = parseFloat(r.revenue);
    });

    monthlyExpenses.forEach((e) => {
      months[e.month].expenses = parseFloat(e.total);
    });

    // Calculate profit for each month
    Object.keys(months).forEach((key) => {
      months[key].profit = months[key].revenue - months[key].expenses;
    });

    res.json({
      data: {
        year,
        months: Object.values(months),
      },
    });
  } catch (error) {
    console.error("Get monthly breakdown error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Get service profitability
async function getServiceProfitability(req, res) {
  try {
    const { companyId } = req.params;

    const serviceProfit = await db.getMany(
      `SELECT 
        s.id,
        s.service_name,
        s.cost_price,
        s.selling_price,
        (s.selling_price - s.cost_price) as margin,
        ((s.selling_price - s.cost_price) / s.selling_price * 100)::numeric(5,2) as margin_percent,
        COUNT(ii.id) as times_sold,
        SUM(ii.quantity) as total_quantity,
        SUM(ii.line_total) as total_revenue
       FROM services s
       LEFT JOIN invoice_items ii ON s.id = ii.service_id
       LEFT JOIN invoices i ON ii.invoice_id = i.id AND i.payment_status = 'PAID'
       WHERE s.company_id = $1 AND s.is_active = true
       GROUP BY s.id, s.service_name, s.cost_price, s.selling_price
       ORDER BY total_revenue DESC NULLS LAST`,
      [companyId]
    );

    res.json({ data: serviceProfit });
  } catch (error) {
    console.error("Get service profitability error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

module.exports = {
  getProfitLossReport,
  getMonthlyBreakdown,
  getServiceProfitability,
};

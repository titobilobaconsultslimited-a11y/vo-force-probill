// Reports/P&L Routes
const express = require("express");
const router = express.Router({ mergeParams: true });
const { authenticateToken, verifyCompanyOwner } = require("../middleware/authMiddleware");
const {
  getProfitLossReport,
  getMonthlyBreakdown,
  getServiceProfitability,
} = require("../controllers/reportController");

// Apply authentication
router.use(authenticateToken);
router.use(verifyCompanyOwner);

router.get("/profit-loss", getProfitLossReport);
router.get("/monthly", getMonthlyBreakdown);
router.get("/services", getServiceProfitability);

module.exports = router;

// Expenses Routes
const express = require("express");
const router = express.Router({ mergeParams: true });
const { authenticateToken, verifyCompanyOwner } = require("../middleware/authMiddleware");
const {
  getExpenses,
  createExpense,
  getExpenseSummary,
  deleteExpense,
} = require("../controllers/expenseController");

// Apply authentication
router.use(authenticateToken);
router.use(verifyCompanyOwner);

router.get("/", getExpenses);
router.post("/", createExpense);
router.get("/summary/by-category", getExpenseSummary);
router.delete("/:expenseId", deleteExpense);

module.exports = router;

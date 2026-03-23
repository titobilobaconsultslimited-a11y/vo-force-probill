// Invoices Routes
const express = require("express");
const router = express.Router({ mergeParams: true });
const { authenticateToken, verifyCompanyOwner } = require("../middleware/authMiddleware");
const {
  createInvoice,
  getInvoices,
  getInvoice,
  updateInvoiceStatus,
} = require("../controllers/invoiceController");

// Apply authentication
router.use(authenticateToken);
router.use(verifyCompanyOwner);

router.get("/", getInvoices);
router.post("/", createInvoice);
router.get("/:invoiceId", getInvoice);
router.patch("/:invoiceId/status", updateInvoiceStatus);

module.exports = router;

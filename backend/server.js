require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "VO Force ProBill Backend is running" });
});

// API Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/companies/:companyId/services", require("./routes/services"));
app.use("/api/companies/:companyId/invoices", require("./routes/invoices"));
app.use("/api/companies/:companyId/expenses", require("./routes/expenses"));
app.use("/api/companies/:companyId/reports", require("./routes/reports"));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: "This endpoint does not exist",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 VO Force ProBill Backend running on port ${PORT}`);
  console.log(`📍 API URL: http://localhost:${PORT}`);
  console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;

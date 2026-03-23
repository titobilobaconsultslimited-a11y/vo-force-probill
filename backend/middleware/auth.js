// JWT Authentication middleware
const { verifyToken, extractToken } = require("./authUtils");

// Middleware to verify JWT and attach user to request
function authenticateToken(req, res, next) {
  const token = extractToken(req);

  if (!token) {
    return res.status(401).json({ error: "Unauthorized", message: "No token provided" });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: "Unauthorized", message: "Invalid token" });
  }

  req.user = decoded;
  next();
}

// Middleware to verify user owns the company
async function verifyCompanyOwner(req, res, next) {
  try {
    const { companyId } = req.params;
    const userId = req.user.userId;

    const db = require("../db/queries");
    const company = await db.getOne(
      "SELECT id, user_id FROM companies WHERE id = $1",
      [companyId]
    );

    if (!company) {
      return res.status(404).json({ error: "Company not found" });
    }

    if (company.user_id !== userId) {
      return res.status(403).json({ error: "Forbidden", message: "You don't own this company" });
    }

    req.company = company;
    next();
  } catch (error) {
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

module.exports = {
  authenticateToken,
  verifyCompanyOwner,
};


// Authentication Controller
const db = require("../db/queries");
const { generateToken, hashPassword, comparePassword } = require("../middleware/authUtils");

// Email validation helper
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Password validation
function isValidPassword(password) {
  return password && password.length >= 8;
}

// Signup
async function signup(req, res) {
  try {
    const { email, password, fullName } = req.body;

    // Validation
    if (!email || !password || !fullName) {
      return res.status(400).json({
        error: "Missing required fields",
        message: "email, password, and fullName are required",
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: "Invalid email format" });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({
        error: "Invalid password",
        message: "Password must be at least 8 characters",
      });
    }

    // Check if user exists
    const exists = await db.userExists(email);
    if (exists) {
      return res.status(409).json({ error: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user = await db.createUser(email, hashedPassword, fullName);

    // Create default company
    const company = await db.createCompany(user.id, `${fullName}'s Company`);

    // Generate token
    const token = generateToken(user.id, user.email);

    res.status(201).json({
      message: "Signup successful",
      data: {
        user: {
          id: user.id,
          email: user.email,
          fullName: user.full_name,
        },
        company: {
          id: company.id,
          name: company.company_name,
        },
        token,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

// Login
async function login(req, res) {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        error: "Missing required fields",
        message: "email and password are required",
      });
    }

    // Get user
    const user = await db.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Check password
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Get company
    const company = await db.getCompanyByUser(user.id);

    // Generate token
    const token = generateToken(user.id, user.email);

    res.status(200).json({
      message: "Login successful",
      data: {
        user: {
          id: user.id,
          email: user.email,
          fullName: user.full_name,
        },
        company: company ? { id: company.id, name: company.company_name } : null,
        token,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Server error", message: error.message });
  }
}

module.exports = {
  signup,
  login,
};

// Database utilities for queries and helpers
const pool = require("./connection");

// Execute a query with parameters
async function query(text, params = []) {
  const start = Date.now();
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log("Executed query", { text, duration, rows: result.rowCount });
    return result;
  } catch (error) {
    console.error("Database query error", { text, error });
    throw error;
  }
}

// Get a single row
async function getOne(text, params = []) {
  const res = await query(text, params);
  return res.rows.length > 0 ? res.rows[0] : null;
}

// Get multiple rows
async function getMany(text, params = []) {
  const res = await query(text, params);
  return res.rows;
}

// Execute INSERT and return the created object
async function insert(text, params = []) {
  const res = await query(text, params);
  return res.rows[0];
}

// Execute UPDATE and return the updated object
async function update(text, params = []) {
  const res = await query(text, params);
  return res.rows[0];
}

// Check if a user exists by email
async function userExists(email) {
  const result = await getOne("SELECT id FROM users WHERE email = $1", [email]);
  return result !== null;
}

// Get user by email
async function getUserByEmail(email) {
  return await getOne("SELECT id, email, password, full_name FROM users WHERE email = $1", [
    email,
  ]);
}

// Get user by ID
async function getUserById(id) {
  return await getOne(
    "SELECT id, email, full_name, created_at FROM users WHERE id = $1",
    [id]
  );
}

// Create new user
async function createUser(email, hashedPassword, fullName) {
  return await insert(
    `INSERT INTO users (email, password, full_name) 
     VALUES ($1, $2, $3) 
     RETURNING id, email, full_name, created_at`,
    [email, hashedPassword, fullName]
  );
}

// Get company by user
async function getCompanyByUser(userId) {
  return await getOne(
    `SELECT * FROM companies WHERE user_id = $1`,
    [userId]
  );
}

// Create company
async function createCompany(userId, companyName) {
  return await insert(
    `INSERT INTO companies (user_id, company_name) 
     VALUES ($1, $2) 
     RETURNING id, user_id, company_name, created_at`,
    [userId, companyName]
  );
}

module.exports = {
  query,
  getOne,
  getMany,
  insert,
  update,
  userExists,
  getUserByEmail,
  getUserById,
  createUser,
  getCompanyByUser,
  createCompany,
};

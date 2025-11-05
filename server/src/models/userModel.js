import pool from "../config/dbConnection.js";

// ----- Core DB functions -----

export const findAllUsers = async () => {
  const result = await pool.query(
    "SELECT id, name, email, role FROM users ORDER BY id DESC"
  );
  return result.rows;
};

export const findUserById = async (id) => {
  const result = await pool.query(
    "SELECT id, name, email, password, role FROM users WHERE id = $1",
    [id]
  );
  return result.rows[0];
};

export const insertUser = async ({ name, email, password, role = "user" }) => {
  const result = await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role",
    [name, email, password, role]
  );
  return result.rows[0];
};

// Generic update function
export const updateUserById = async (id, fields) => {
  const keys = Object.keys(fields);
  if (keys.length === 0) return null;

  const setClause = keys.map((key, idx) => `${key}=$${idx + 1}`).join(", ");
  const values = Object.values(fields);

  const result = await pool.query(
    `UPDATE users SET ${setClause} WHERE id=$${
      keys.length + 1
    } RETURNING id, name, email, role`,
    [...values, id]
  );
  return result.rows[0];
};

export const removeUserById = async (id) => {
  const result = await pool.query(
    "DELETE FROM users WHERE id = $1 RETURNING id, name, email, role",
    [id]
  );
  return result.rows[0];
};

// ----- Service aliases for controllers -----
export const getUserByIdService = findUserById;
export const updateUserService = updateUserById;

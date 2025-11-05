import dotenv from "dotenv";
import pkg from "pg";
const { Pool } = pkg;

dotenv.config();

// Sanitize password: dotenv may preserve surrounding quotes in some .env files
let rawPassword = process.env.PG_PASSWORD;
if (typeof rawPassword === "string") {
  rawPassword = rawPassword.trim();
  // remove enclosing single or double quotes
  if (
    (rawPassword.startsWith('"') && rawPassword.endsWith('"')) ||
    (rawPassword.startsWith("'") && rawPassword.endsWith("'"))
  ) {
    rawPassword = rawPassword.slice(1, -1);
  }
}

const password =
  typeof rawPassword === "string" && rawPassword.length > 0
    ? rawPassword
    : undefined;

if (!password) {
  console.warn(
    "Warning: PG_PASSWORD not set or empty. Confirm your .env contains PG_PASSWORD=your_password"
  );
}

// console.log("PG_USER:", process.env.PG_USER);
// console.log("PG_PASSWORD:", process.env.PG_PASSWORD);
// console.log("PG_PASSWORD type:", typeof process.env.PG_PASSWORD);

const pool = new Pool({
  host: process.env.PG_HOST,
  user: process.env.PG_USER,
  password,
  database: process.env.PG_DATABASE,
  port: process.env.PG_PORT ? parseInt(process.env.PG_PORT, 10) : undefined,
});

export default pool;

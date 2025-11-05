import bcrypt from "bcryptjs";
import db from "../config/dbConnection.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { log, error } from "../utils/logger.js";
dotenv.config();

const sendResponse = (res, status, message, payload = {}) =>
  res.status(status).json({ status, message, ...payload });

const now = () => Date.now();

const makeReqInfo = (req) => ({
  method: req?.method,
  url: req?.originalUrl || req?.url,
});

export const register = async (req, res, next) => {
  const start = now();
  try {
    const { name, email, password } = req.body;
    log("register called", { ...makeReqInfo(req), body: { name, email } });

    const hashedPassword = await bcrypt.hash(password, 10);

    const { rows } = await db.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, role`,
      [name, email, hashedPassword, "user"]
    );

    const user = rows[0];
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    sendResponse(res, 201, "User registered successfully", { user, token });
    log("register success", {
      userId: user.id,
      duration: `${now() - start}ms`,
    });
  } catch (err) {
    error("register error", {
      message: err?.message || err,
      duration: `${now() - start}ms`,
      req: makeReqInfo(req),
    });
    next(err);
  }
};

export const login = async (req, res, next) => {
  const start = now();
  try {
    const { email, password } = req.body;
    log("login called", { ...makeReqInfo(req), body: { email } });

    const { rows } = await db.query("SELECT * FROM users WHERE email=$1", [
      email,
    ]);
    if (!rows.length) {
      log("login user not found", { email, duration: `${now() - start}ms` });
      return sendResponse(res, 404, "User not found");
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      log("login invalid credentials", {
        email,
        duration: `${now() - start}ms`,
      });
      return sendResponse(res, 401, "Invalid credentials");
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    // Always return { user, token } at top level
    sendResponse(res, 200, "Login successful", {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });

    log("login success", {
      userId: user.id,
      duration: `${now() - start}ms`,
      token: token,
    });
  } catch (err) {
    error("login error", {
      message: err?.message || err,
      duration: `${now() - start}ms`,
      req: makeReqInfo(req),
    });
    next(err);
  }
};

export const getProfile = async (req, res, next) => {
  const start = now();
  try {
    log("getProfile called", { ...makeReqInfo(req), userId: req.user?.id });
    const { rows } = await db.query(
      "SELECT id, name, email, role, created_at FROM users WHERE id=$1",
      [req.user.id]
    );
    if (!rows.length) {
      log("getProfile not found", {
        userId: req.user?.id,
        duration: `${now() - start}ms`,
      });
      return sendResponse(res, 404, "User not found");
    }

    sendResponse(res, 200, "Profile fetched successfully", { user: rows[0] });
    log("getProfile success", {
      userId: req.user?.id,
      duration: `${now() - start}ms`,
    });
  } catch (err) {
    error("getProfile error", {
      message: err?.message || err,
      duration: `${now() - start}ms`,
      req: makeReqInfo(req),
    });
    next(err);
  }
};

export const logout = (req, res) => {
  sendResponse(res, 200, "Logged out successfully");
};

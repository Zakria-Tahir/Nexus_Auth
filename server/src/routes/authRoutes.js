import express from "express";
import {
  register,
  login,
  getProfile,
  logout,
} from "../controllers/authController.js";
import auth from "../middlewares/auth.js";
import { log } from "../utils/logger.js";

const router = express.Router();

// request logger middleware for this router
router.use((req, res, next) => {
  const safeBody = { ...req.body };
  if (safeBody.password) safeBody.password = "[REDACTED]";
  log("authRoutes", {
    method: req.method,
    path: req.originalUrl,
    body: safeBody,
    user: req.user?.id,
  });
  next();
});

// Public
router.post("/register", register);
router.post("/login", login);

// Private
router.get("/me", auth.authenticate, getProfile);
router.post("/logout", auth.authenticate, logout);

export default router;

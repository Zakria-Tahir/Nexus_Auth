import express from "express";
import { getMe, updateMe } from "../controllers/profileController.js";
import auth from "../middlewares/auth.js";
import { log } from "../utils/logger.js";

const router = express.Router();

// request logger
router.use((req, res, next) => {
  const safeBody = { ...req.body };
  if (safeBody.password) safeBody.password = "[REDACTED]";
  log("profileRoutes", {
    method: req.method,
    path: req.originalUrl,
    body: safeBody,
    user: req.user?.id,
  });
  next();
});

// Protect all profile routes
router.use(auth.authenticate);

// Get current user's profile
router.get("/me", getMe);

// Update current user's profile
router.put("/me", updateMe); // PUT /api/profile/me

export default router;

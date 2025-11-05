import express from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  updateUserRole,
} from "../controllers/userController.js";
import validateUser from "../middlewares/inputValidator.js";
import auth from "../middlewares/auth.js";
import { log } from "../utils/logger.js";

const router = express.Router();

// Request logger
router.use((req, res, next) => {
  const safeBody = { ...req.body };
  if (safeBody.password) safeBody.password = "[REDACTED]";
  log("userRoutes", {
    method: req.method,
    path: req.originalUrl,
    body: safeBody,
    user: req.user?.id,
  });
  next();
});

// Protect all routes
router.use(auth.authenticate);

// Admin or moderator can fetch all users
router.get(
  "/",
  auth.authorize("admin", "moderator"), // allow moderators as well
  (req, res, next) => {
    console.log("Fetching all users with admin/moderator token", {
      token: req.user?.token,
      userId: req.user?.id,
    });
    next();
  },
  getAllUsers
);

// Admin-only routes
router.post("/", auth.authorize("admin"), validateUser, createUser);
router.patch("/:id", auth.authorize("admin"), validateUser, updateUser);
router.delete("/:id", auth.authorize("admin"), deleteUser);

// PATCH route for updating role only (admin-only)
router.patch("/:id/role", auth.authorize("admin"), updateUserRole);

// Admin or self can fetch a single user
router.get("/:id", auth.authorize("admin", "self"), getUserById);

export default router;

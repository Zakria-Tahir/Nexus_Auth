import { getUserByIdService, updateUserService } from "../models/userModel.js";
import bcrypt from "bcryptjs";
import { log, error } from "../utils/logger.js";

const handleResponse = (res, status, message, data = null) =>
  res.status(status).json({ status, message, data });

export const getMe = async (req, res) => {
  try {
    log("getMe called", { userId: req.user?.id });
    const user = await getUserByIdService(req.user.id);
    if (!user) return handleResponse(res, 404, "User not found");

    // Never send back password
    const { password, ...safeUser } = user;

    handleResponse(res, 200, "Profile fetched successfully", safeUser);
    log("getMe success", { userId: req.user?.id });
  } catch (err) {
    error("getMe error", err?.message || err);
    return handleResponse(res, 500, "Server error");
  }
};

export const updateMe = async (req, res) => {
  try {
    log("updateMe called", {
      userId: req.user?.id,
      body: { ...req.body, password: "[REDACTED]" },
    });

    const { name, email, currentPassword, newPassword } = req.body;

    const user = await getUserByIdService(req.user.id);
    if (!user) return handleResponse(res, 404, "User not found");

    // --- Password change flow ---
    if (newPassword) {
      if (!currentPassword) {
        return handleResponse(res, 400, "Current password required");
      }
      const match = await bcrypt.compare(currentPassword, user.password);
      if (!match) {
        return handleResponse(res, 401, "Current password incorrect");
      }
    }

    // --- Build update object safely ---
    const updatedData = {
      name: name || user.name,
      email: email || user.email,
    };

    if (newPassword) {
      updatedData.password = await bcrypt.hash(newPassword, 10);
    }

    const updatedUser = await updateUserService(req.user.id, updatedData);

    // Don’t leak password
    const { password, ...safeUser } = updatedUser;

    handleResponse(res, 200, "Profile updated successfully", safeUser);
    log("updateMe success", { userId: req.user?.id });
  } catch (err) {
    error("updateMe error", err?.message || err);
    return handleResponse(res, 500, "Server error");
  }
};

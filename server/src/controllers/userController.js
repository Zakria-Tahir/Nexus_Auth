import {
  findAllUsers,
  findUserById,
  insertUser,
  updateUserById,
  removeUserById,
} from "../models/userModel.js";
import { log, error } from "../utils/logger.js";

const handleResponse = (res, status, message, data = null) => {
  log("handleResponse", { status, message, hasData: !!data });
  return res.status(status).json({ status, message, data });
};

// Admin creates a user
export const createUser = async (req, res, next) => {
  try {
    log("createUser called", {
      by: req.user?.id,
      body: { ...req.body, password: "[REDACTED]" },
    });

    const { name, email } = req.body;
    const user = await insertUser({ name, email });

    handleResponse(res, 201, "User created successfully", user);
    log("createUser success", { createdUserId: user.id });
  } catch (err) {
    error("createUser error", { message: err?.message, stack: err?.stack });
    next(err);
  }
};

// Admin reads all users
export const getAllUsers = async (req, res, next) => {
  try {
    log("getAllUsers called", { by: req.user?.id });
    const users = await findAllUsers();

    handleResponse(res, 200, "Users retrieved successfully", users);
    log("getAllUsers success", { count: users.length });
  } catch (err) {
    error("getAllUsers error", { message: err?.message, stack: err?.stack });
    next(err);
  }
};

// Admin reads one user
export const getUserById = async (req, res, next) => {
  try {
    log("getUserById called", { by: req.user?.id, target: req.params.id });
    const user = await findUserById(req.params.id);

    if (!user) {
      log("getUserById not found", { target: req.params.id });
      return handleResponse(res, 404, "User not found");
    }

    handleResponse(res, 200, "User retrieved successfully", user);
    log("getUserById success", { target: req.params.id });
  } catch (err) {
    error("getUserById error", { message: err?.message, stack: err?.stack });
    next(err);
  }
};

// Admin updates a user
export const updateUser = async (req, res, next) => {
  try {
    log("updateUser called", {
      by: req.user?.id,
      target: req.params.id,
      body: { ...req.body, password: "[REDACTED]" },
    });

    const { name, email, role } = req.body;
    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (role) updateData.role = role;

    const user = await updateUserById(req.params.id, updateData);

    if (!user) {
      log("updateUser not found", { target: req.params.id });
      return handleResponse(res, 404, "User not found");
    }

    handleResponse(res, 200, "User updated successfully", user);
    log("updateUser success", { target: req.params.id });
  } catch (err) {
    error("updateUser error", { message: err?.message, stack: err?.stack });
    next(err);
  }
};

// Admin deletes a user
export const deleteUser = async (req, res, next) => {
  try {
    log("deleteUser called", { by: req.user?.id, target: req.params.id });
    const user = await removeUserById(req.params.id);

    if (!user) {
      log("deleteUser not found", { target: req.params.id });
      return handleResponse(res, 404, "User not found");
    }

    handleResponse(res, 200, "User deleted successfully", user);
    log("deleteUser success", { target: req.params.id });
  } catch (err) {
    error("deleteUser error", { message: err?.message, stack: err?.stack });
    next(err);
  }
};

// Admin updates a user's role
export const updateUserRole = async (req, res, next) => {
  try {
    log("updateUserRole called", {
      by: req.user?.id,
      target: req.params.id,
      body: req.body,
    });

    const { role } = req.body;
    if (!role) {
      return handleResponse(res, 400, "Role is required");
    }

    const user = await updateUserById(req.params.id, { role });

    if (!user) {
      log("updateUserRole not found", { target: req.params.id });
      return handleResponse(res, 404, "User not found");
    }

    handleResponse(res, 200, "User role updated successfully", user);
    log("updateUserRole success", { target: req.params.id });
  } catch (err) {
    error("updateUserRole error", { message: err?.message, stack: err?.stack });
    next(err);
  }
};

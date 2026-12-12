import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { requirePermission } from "../middleware/requirePermission.js";
import {
  deleteAccount,
  getAllUsers,
  getMe,
} from "../controllers/userController.js";

const userRoute = Router();

userRoute.get(
  "/users",
  requireAuth,
  requirePermission("users", "read", "admin"),
  getAllUsers,
);
userRoute.get(
  "/users/me",
  requireAuth,
  requirePermission("users", "read"),
  getMe,
);

userRoute.delete(
  "/users/delete-account/{:id}",
  requireAuth,
  requirePermission("users", "delete"),
  deleteAccount,
);

export default userRoute;

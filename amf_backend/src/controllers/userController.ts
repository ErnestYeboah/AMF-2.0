import type { Request, Response } from "express";
import type { User } from "../utils/zod_types.js";
import knex from "../config/knexConfig.js";
import type { AuthUser, PermissionScope } from "../utils/types.js";

export const getAllUsers = async (
  req: Request,
  res: Response,
  next: Function,
) => {
  try {
    const users = await knex<User>("users").select("email", "role");
    res.status(200).json({ users });
  } catch (e) {
    next(e);
  }
};

export const getMe = async (req: Request, res: Response, next: Function) => {
  try {
    const { email } = (req as AuthUser).authUser;

    const foundUser = await knex<User>("users").where("email", email).first();
    if (!foundUser) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user: foundUser });
  } catch (e) {
    next(e);
  }
};

export const deleteAccount = async (
  req: Request,
  res: Response,
  next: Function,
) => {
  try {
    const { email } = (req as AuthUser).authUser;
    const { own_only } = (req as PermissionScope).permissionScope;
    const userId = Number(req.params.id);

    if (own_only) {
      const accountToDelete = await knex<User>("users")
        .where("email", email)
        .del();
      if (!accountToDelete) {
        return res.status(404).json({ message: "User not found" });
      }
    }
    if (userId && !own_only) {
      const userFound = await knex<User>("users").where("id", userId).del();
      if (!userFound) {
        return res.status(404).json({ message: "User not found" });
      }
    } else {
      return res.status(403).json({ message: "You do not have permission" });
    }

    return res.status(200).json({ message: "Account deleted successfully" });
  } catch (e) {
    next(e);
  }
};

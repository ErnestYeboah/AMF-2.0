import type { Request, Response, NextFunction } from "express";
import knex from "../config/knexConfig.js";
import type { Cart } from "../utils/zod_types.js";

export const deleteExpiredGuestCart = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    //  delete all expired guest card
    await knex<Cart>("cart")
      .andWhereNot("expires_at", null)
      .andWhere("expires_at", "<=", knex.fn.now())
      .del();

    next();
  } catch (e) {
    next(e);
  }
};

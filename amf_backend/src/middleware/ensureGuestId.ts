import type { NextFunction, Request, Response } from "express";

export const ensureGuestId = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!req.session.user && !req.session.guestId) {
    req.session.guestId = req.session.id;
  }

  next();
};

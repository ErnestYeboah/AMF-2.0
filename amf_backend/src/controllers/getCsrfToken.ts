import type { NextFunction, Request, Response } from "express";
import { generateCsrfToken } from "../config/csrfConfig.js";

export const getCsrfToken = (req: Request, res: Response) => {
  const csrfToken = generateCsrfToken(req, res);
  res.status(200).json({ csrfToken });
};

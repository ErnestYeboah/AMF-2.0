import type { Request, Response, NextFunction } from "express";
import {
  LoginCredential,
  OtpPayload,
  type Otp,
  type User,
} from "../utils/zod_types.js";
import { fromZodError } from "zod-validation-error";
import knex from "../config/knexConfig.js";
import crypto from "node:crypto";
import logger from "../config/pinoConfig.js";
import { generateCsrfToken } from "../config/csrfConfig.js";
import {
  createOtpJobId,
  sendOtpEmailJobQueue,
} from "../services/bullmq/job-queues.js";
import { mergeGuestCart } from "../services/cartService.js";
import {
  getStoredData,
  invalidateCache,
  saveItemToRedis,
} from "../services/redis/redisCache.js";

const OTP_TTL_SECONDS = 15 * 60;
const getOtpKey = (email: string) => `otp_payload:${email}`;

export const sendLoginOtp = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { data, success, error } = LoginCredential.safeParse(req.body);

    if (!success)
      return res.status(400).json({ message: fromZodError(error).message });

    const { email } = data;

    const otp = crypto.randomInt(100000, 900000).toString();

    await saveItemToRedis(
      { otp, requested_by: email },
      getOtpKey(email),
      OTP_TTL_SECONDS,
    );

    try {
      const jobId = createOtpJobId(email, otp, req.get("idempotency-key"));
      await sendOtpEmailJobQueue.add("sendEmailJob", { email, otp }, { jobId });
    } catch (e) {
      logger.error({ message: "Node mailer not responding", e });
      return res.status(500).json({ message: "Could not send otp" });
    }

    return res.status(200).json({ message: "Confirm otp to login" });
  } catch (e) {
    logger.error({ message: "Could not send otp", e });
    next(e);
  }
};

export const verifyAndLoginUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { data, success, error } = OtpPayload.safeParse(req.body);
    if (!success)
      return res.status(400).json({ message: fromZodError(error).message });
    const { otp, requested_by } = data;
    const guestId = req.session.guestId ?? req.session.id;

    const otpPayload = await getStoredData<Otp>(getOtpKey(requested_by));
    const storedOtp = otpPayload?.otp;
    const storedEmail = otpPayload?.requested_by;

    if (!storedOtp) return res.status(403).json({ message: "otp expired" });
    if (requested_by !== storedEmail)
      return res.status(403).json({ message: "User not found" });
    if (otp !== storedOtp)
      return res.status(403).json({ message: "Invalid otp" });

    await knex.transaction(async (trx) => {
      const foundUser = await trx<User>("users")
        .where("email", requested_by)
        .first();

      if (!foundUser) {
        await trx<User>("users").insert({ email: requested_by });
      }

      await mergeGuestCart(trx, guestId, requested_by);
    });

    await invalidateCache(getOtpKey(requested_by));

    req.session.regenerate((regErr) => {
      if (regErr) return next(regErr);

      req.session.user = requested_by;
      req.session.guestId = guestId;

      req.session.save((saveErr) => {
        if (saveErr) return next(saveErr);
        const csrfToken = generateCsrfToken(req, res);
        return res.status(200).json({ csrfToken, message: "User logged in" });
      });
    });
  } catch (e) {
    logger.error({ message: "Could not log in user", e });
    next(e);
  }
};

export const checkAuth = async (req: Request, res: Response) => {
  const isSignedIn = req.session.user;
  if (isSignedIn) return res.status(200).json({ isSignedIn: true });
  else return res.status(200).json({ isSignedIn: false });
};

export const logOut = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    req.session.destroy((err) => {
      if (err) return next(err);
      res.clearCookie("sid");
      logger.info({
        message: "User logged out successfully",
      });
      return res.status(200).json({ message: "User logged out" });
    });
  } catch (e) {
    logger.error({ message: "Could not log out user", e });
    next(e);
  }
};

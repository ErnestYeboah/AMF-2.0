import { ipKeyGenerator, rateLimit } from "express-rate-limit";
import type { Request } from "express";
import { RedisStore, type RedisReply } from "rate-limit-redis";
import { redisClient } from "../services/redis/redisConfig.js";

const store = new RedisStore({
  prefix: "rate-limit:",
  sendCommand: (command: string, ...args: string[]) =>
    redisClient.call(command, ...args) as Promise<RedisReply>,
});

export const sendLoginOtpLimit = rateLimit({
  limit: 3,
  windowMs: 10 * 60 * 1000,
  message: { message: "RATE LIMIT" },
  standardHeaders: "draft-7",
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    const email = req.body?.email;
    if (email) return email;
    return ipKeyGenerator(req.ip as string);
  },
  store,
});

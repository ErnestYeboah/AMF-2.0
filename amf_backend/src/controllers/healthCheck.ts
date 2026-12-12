import type { Request, Response } from "express";
import knex from "../config/knexConfig.js";
import { redisClient } from "../services/redis/redisConfig.js";

const PING_TIMEOUT_MS = 2000;

function withTimeout<T>(
  promise: Promise<T>,
  ms: number,
  label: string,
): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(
        () => reject(new Error(`${label} timed out after ${ms}ms`)),
        ms,
      ),
    ),
  ]);
}

export const healthCheck = async (_req: Request, res: Response) => {
  const health: Record<string, unknown> = {
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    checks: {
      server: { status: "ok" },
      database: { status: "unknown", responseTime: null },
      redis: { status: "unknown", responseTime: null },
    },
  };

  const checks = health.checks as Record<string, Record<string, unknown>>;

  const [dbResult, redisResult] = await Promise.allSettled([
    (async () => {
      const start = Date.now();
      await withTimeout(
        knex.raw("SELECT 1"),
        PING_TIMEOUT_MS,
        "Database check",
      );
      return Date.now() - start;
    })(),
    (async () => {
      const start = Date.now();
      const pong = await withTimeout(
        redisClient.ping(),
        PING_TIMEOUT_MS,
        "Redis check",
      );
      if (pong !== "PONG") {
        throw new Error(`Unexpected Redis ping response: ${pong}`);
      }
      return Date.now() - start;
    })(),
  ]);

  if (dbResult.status === "fulfilled") {
    checks.database = {
      status: "ok",
      responseTime: `${dbResult.value}ms`,
    };
  } else {
    health.status = "error";
    checks.database = {
      status: "failed",
      error:
        dbResult.reason instanceof Error
          ? dbResult.reason.message
          : "Unknown error",
    };
  }

  if (redisResult.status === "fulfilled") {
    checks.redis = {
      status: "ok",
      responseTime: `${redisResult.value}ms`,
    };
  } else {
    health.status = "error";
    checks.redis = {
      status: "failed",
      error:
        redisResult.reason instanceof Error
          ? redisResult.reason.message
          : "Unknown error",
    };
  }

  return res.status(health.status === "ok" ? 200 : 503).json(health);
};

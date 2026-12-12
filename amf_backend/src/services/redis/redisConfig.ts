import { Redis } from "ioredis";
import { env } from "../../env.js";
import logger from "../../config/pinoConfig.js";

const isProduction = env.nodeEnv === "production";
const redis_url = isProduction ? env.prodRedisUrl : env.devRedisUrl;

export const redisClient = new Redis(redis_url, {
  enableReadyCheck: true,
  maxRetriesPerRequest: 3,
});

redisClient.on("error", (err: unknown) => {
  const error = err instanceof Error ? err.message : "";
  logger.error({ message: "Redis client failed to connect", error });
});

redisClient.on("reconnecting", () => {
  logger.info("Redis client reconnecting");
});

redisClient.on("ready", () => {
  logger.info("Redis client connected");
});

export const connectRedis = async (): Promise<void> => {
  if (redisClient.status === "ready") return;

  if (redisClient.status === "connecting") {
    await new Promise<void>((resolve, reject) => {
      const onReady = () => {
        redisClient.off("error", onError);
        resolve();
      };
      const onError = (err: Error) => {
        redisClient.off("ready", onReady);
        reject(err);
      };
      redisClient.once("ready", onReady);
      redisClient.once("error", onError);
    });
    return;
  }

  if (redisClient.status === "wait" || redisClient.status === "end") {
    await redisClient.connect();
  }
};

export const disconnectRedis = async (): Promise<void> => {
  if (redisClient.status === "end") return;

  try {
    if (redisClient.status === "wait") {
      redisClient.disconnect();
      return;
    }
    await redisClient.quit();
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (!message.includes("Connection is closed")) {
      throw err;
    }
  }
};

export const createBullMqConnection = (role = "BullMQ") => {
  const client = new Redis(redis_url, {
    enableReadyCheck: true,
    maxRetriesPerRequest: null,
  });

  client.on("error", (err: Error) => {
    logger.error({
      message: `${role} Redis client error`,
      error: err.message,
    });
  });

  client.on("ready", () => {
    logger.info(`${role} Redis client connected`);
  });

  client.on("reconnecting", () => {
    logger.info(`${role} Redis client reconnecting`);
  });

  return client;
};

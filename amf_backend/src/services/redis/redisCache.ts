import logger from "../../config/pinoConfig.js";
import { redisClient } from "./redisConfig.js";

type CachedData<T> = {
  value: T;
  hit: boolean;
};

export const getOrSaveCacheData = async <T>(
  key: string,
  ttl: number = 24 * 2 * 3600,
  saveDbfunc: () => Promise<T>,
): Promise<CachedData<T>> => {
  try {
    const cachedData = await redisClient.get(key);
    if (cachedData !== null) {
      const data = JSON.parse(cachedData);
      return { hit: true, value: data };
    }
  } catch (e) {
    logger.error({ message: "Could not get cached data", e });
  }

  const data = await saveDbfunc();

  try {
    await redisClient.set(key, JSON.stringify(data), "EX", ttl);
  } catch (e) {
    logger.error({ message: "Could not write to redis", e });
  }
  return { hit: false, value: data };
};

export const getStoredData = async <T>(key: string): Promise<T | null> => {
  const storedData = await redisClient.get(key);
  return storedData ? (JSON.parse(storedData) as T) : null;
};

export const saveItemToRedis = async <T>(
  value: T,
  key: string,
  ttl: number,
) => {
  await redisClient.set(key, JSON.stringify(value), "EX", ttl);
};

export const invalidateCache = async (key: string) => {
  await redisClient.del(key);
};

import logger from "../../config/pinoConfig.js";
import { redisClient } from "./redisConfig.js";
export const getOrSaveCacheData = async (key, ttl = 24 * 2 * 3600, saveDbfunc) => {
    try {
        const cachedData = await redisClient.get(key);
        if (cachedData !== null) {
            const data = JSON.parse(cachedData);
            return { hit: true, value: data };
        }
    }
    catch (e) {
        logger.error({ message: "Could not get cached data", e });
    }
    const data = await saveDbfunc();
    try {
        await redisClient.set(key, JSON.stringify(data), "EX", ttl);
    }
    catch (e) {
        logger.error({ message: "Could not write to redis", e });
    }
    return { hit: false, value: data };
};
export const getStoredData = async (key) => {
    const storedData = await redisClient.get(key);
    return storedData ? JSON.parse(storedData) : null;
};
export const saveItemToRedis = async (value, key, ttl) => {
    await redisClient.set(key, JSON.stringify(value), "EX", ttl);
};
export const invalidateCache = async (key) => {
    await redisClient.del(key);
};
//# sourceMappingURL=redisCache.js.map
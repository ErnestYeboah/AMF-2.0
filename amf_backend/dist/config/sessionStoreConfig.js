import session from "express-session";
import { env } from "../env.js";
// import connectPg from "connect-pg-simple";
import { RedisStore } from "connect-redis";
import { redisClient } from "../services/redis/redisConfig.js";
const connectRedisClient = {
    get: (key) => redisClient.get(key),
    set: (key, value, options) => {
        if (options?.expiration) {
            const { type, value: ttl } = options.expiration;
            return type === "PX"
                ? redisClient.set(key, value, "PX", ttl)
                : redisClient.set(key, value, "EX", ttl);
        }
        return redisClient.set(key, value);
    },
    expire: (key, seconds) => redisClient.expire(key, seconds),
    del: (keys) => {
        const keyList = Array.isArray(keys) ? keys : [keys];
        if (keyList.length === 0)
            return Promise.resolve(0);
        return redisClient.del(...keyList);
    },
    mGet: (keys) => {
        if (keys.length === 0)
            return Promise.resolve([]);
        return redisClient.mget(...keys);
    },
    async *scanIterator(options) {
        const stream = redisClient.scanStream({
            match: options.MATCH,
            count: options.COUNT,
        });
        for await (const keys of stream) {
            if (keys.length > 0) {
                yield keys;
            }
        }
    },
};
const store = new RedisStore({
    client: connectRedisClient,
    prefix: "sid:",
});
export const SESSION_EXPIRED_TIME = 24 * 7 * 60 * 60 * 1000;
const isProduction = env.nodeEnv === "production";
export const sessionStore = session({
    secret: env.sessionSecret || "",
    cookie: {
        httpOnly: true,
        secure: isProduction,
        maxAge: SESSION_EXPIRED_TIME,
        path: "/",
        sameSite: isProduction ? "none" : "lax",
    },
    name: "sid",
    resave: false,
    saveUninitialized: true,
    store,
    // store: new pgStore({
    //   conObject: dbConfig,
    //   createTableIfMissing: false,
    //   tableName: "sessions",
    // }),
});
//# sourceMappingURL=sessionStoreConfig.js.map
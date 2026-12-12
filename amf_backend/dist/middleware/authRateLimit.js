import { ipKeyGenerator, rateLimit } from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import { redisClient } from "../services/redis/redisConfig.js";
const store = new RedisStore({
    prefix: "rate-limit:",
    sendCommand: (command, ...args) => redisClient.call(command, ...args),
});
export const sendLoginOtpLimit = rateLimit({
    limit: 3,
    windowMs: 10 * 60 * 1000,
    message: { message: "RATE LIMIT" },
    standardHeaders: "draft-7",
    legacyHeaders: false,
    keyGenerator: (req) => {
        const email = req.body?.email;
        if (email)
            return email;
        return ipKeyGenerator(req.ip);
    },
    store,
});
//# sourceMappingURL=authRateLimit.js.map
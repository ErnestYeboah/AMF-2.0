import { Redis } from "ioredis";
export declare const redisClient: Redis<"legacy">;
export declare const connectRedis: () => Promise<void>;
export declare const disconnectRedis: () => Promise<void>;
//# sourceMappingURL=redisConfig.d.ts.map
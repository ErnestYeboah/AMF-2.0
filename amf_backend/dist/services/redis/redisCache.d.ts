type CachedData<T> = {
    value: T;
    hit: boolean;
};
export declare const getOrSaveCacheData: <T>(key: string, ttl: number | undefined, saveDbfunc: () => Promise<T>) => Promise<CachedData<T>>;
export declare const getStoredData: <T>(key: string) => Promise<T | null>;
export declare const saveItemToRedis: <T>(value: T, key: string, ttl: number) => Promise<void>;
export declare const invalidateCache: (key: string) => Promise<void>;
export {};
//# sourceMappingURL=redisCache.d.ts.map
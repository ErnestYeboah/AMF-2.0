declare module "express-session" {
    interface SessionData {
        user: string;
        guestId: string;
    }
}
export declare const SESSION_EXPIRED_TIME: number;
export declare const sessionStore: import("express").RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
//# sourceMappingURL=sessionStoreConfig.d.ts.map
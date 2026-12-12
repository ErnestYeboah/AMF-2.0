import { doubleCsrf } from "csrf-csrf";
import { env } from "../env.js";
import { SESSION_EXPIRED_TIME } from "./sessionStoreConfig.js";
const isProduction = env.nodeEnv === "production";
export const { doubleCsrfProtection, generateCsrfToken } = doubleCsrf({
    getSecret: () => env.csrfSecret,
    size: 16,
    getSessionIdentifier: (req) => String(req.session?.id || req.session?.user || req.ip) || "",
    cookieName: isProduction ? "__Host-csrf-token" : "csrf-token",
    cookieOptions: {
        httpOnly: true,
        secure: isProduction,
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
        sameSite: isProduction ? "none" : "strict",
    },
    getCsrfTokenFromRequest: (req) => req.headers["x-csrf-token"],
});
//# sourceMappingURL=csrfConfig.js.map
import { pinoHttp } from "pino-http";
import logger from "../config/pinoConfig.js";
import { v4 as uuidv4 } from "uuid";
export const pinoLogger = pinoHttp({
    logger,
    // Generate request ID
    genReqId: (req) => {
        return req.headers["x-request-id"] || uuidv4();
    },
    customLogLevel: (_req, res, err) => {
        if (res.statusCode >= 500 || err)
            return "error";
        if (res.statusCode >= 400)
            return "warn";
        return "info";
    },
    customSuccessMessage: (req, res) => {
        return `${req.method} ${req.url} → ${res.statusCode}`;
    },
    customErrorMessage: (req, res, err) => {
        return `${req.method} ${req.url} → ${res.statusCode} - ${err instanceof Error ? err.message : ""}`;
    },
    serializers: {
        req(req) {
            return {
                id: req.id,
                method: req.method,
                url: req.url,
                query: req.query,
                remoteAddress: req.remoteAddress,
                userAgent: req.headers["user-agent"],
            };
        },
        res(res) {
            return {
                statusCode: res.statusCode,
            };
        },
    },
});
//# sourceMappingURL=pinoLogger.js.map
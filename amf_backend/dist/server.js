import http from "node:http";
import { env } from "node:process";
import app from "./app.js";
import { connectRedis, disconnectRedis } from "./services/redis/redisConfig.js";
import knex from "./config/knexConfig.js";
import { startEmailWorker, closeEmailWorker, } from "./services/bullmq/bullmqWokers.js";
import { closeJobQueue } from "./services/bullmq/job-queues.js";
const parsedPort = Number(env.PORT);
const PORT = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535
    ? parsedPort
    : 3000;
const SHUTDOWN_TIMEOUT_MS = 10_000;
let server = null;
let isShuttingDown = false;
async function init() {
    await knex.raw("SELECT 1");
    await connectRedis();
}
async function shutdown(signal, exitCode = 0) {
    if (isShuttingDown)
        return;
    isShuttingDown = true;
    console.log(`Received ${signal}. Closing server and connections...`);
    const forceExitTimer = setTimeout(() => {
        console.error("Forced shutdown after timeout");
        server?.closeAllConnections?.();
        process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forceExitTimer.unref();
    try {
        if (server) {
            await new Promise((resolve, reject) => {
                server.close((err) => (err ? reject(err) : resolve()));
                server.closeIdleConnections?.();
            });
        }
        await closeEmailWorker();
        await closeJobQueue();
        await Promise.all([knex.destroy(), disconnectRedis()]);
        process.exitCode = exitCode;
    }
    catch (err) {
        console.error("Error during graceful shutdown:", err);
        process.exitCode = 1;
    }
}
process.on("SIGINT", () => void shutdown("SIGINT", 0));
process.on("SIGTERM", () => void shutdown("SIGTERM", 0));
process.on("unhandledRejection", (reason) => {
    console.error("Unhandled promise rejection:", reason);
    void shutdown("unhandledRejection", 1);
});
process.on("uncaughtException", (err) => {
    console.error("Uncaught exception:", err);
    server?.closeAllConnections?.();
    process.exit(1);
});
(async () => {
    try {
        await init();
        startEmailWorker();
        server = http.createServer(app);
        server.listen(PORT, () => {
            console.log(`Server listening on http://localhost:${PORT} \t Health Check: http://localhost:${PORT}/health-check`);
        });
    }
    catch (err) {
        console.error("Failed to initialize application:", err);
        process.exit(1);
    }
})();
//# sourceMappingURL=server.js.map
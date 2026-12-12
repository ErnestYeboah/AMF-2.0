import { Worker } from "bullmq";
import { type OtpEmailPayload } from "./job-queues.js";
export declare const startEmailWorker: () => Worker<OtpEmailPayload, void, "sendEmailJob", import("bullmq").RedisQueueBackend, import("bullmq").JobProgress, import("bullmq").ConnectionOptions>;
export declare const closeEmailWorker: () => Promise<void>;
//# sourceMappingURL=bullmqWokers.d.ts.map
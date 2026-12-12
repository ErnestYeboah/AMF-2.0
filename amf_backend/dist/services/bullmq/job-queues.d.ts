import { Queue } from "bullmq";
export declare const OTP_JOB_QUEQUE_NAME = "send_otp_job_queue";
export declare const OTP_JOB_QUEUE_PREFIX = "emailJobQueue";
export type OTP_JOB_NAME = "sendEmailJob";
export type OtpEmailPayload = {
    email: string;
    otp: string;
};
export declare const sendOtpEmailJobQueue: Queue<OtpEmailPayload, void, "sendEmailJob", OtpEmailPayload, void, "sendEmailJob", import("bullmq").RedisQueueBackend, import("bullmq").ConnectionOptions>;
export declare const createOtpJobId: (email: string, otp: string, idempotencyKey?: string) => string;
export declare const closeJobQueue: () => Promise<void>;
//# sourceMappingURL=job-queues.d.ts.map
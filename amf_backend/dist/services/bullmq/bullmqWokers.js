import { Job, Worker } from "bullmq";
import { createOtpJobId, OTP_JOB_QUEQUE_NAME, OTP_JOB_QUEUE_PREFIX, } from "./job-queues.js";
import { sendEmail } from "../nodemailer/nodemailer.js";
import logger from "../../config/pinoConfig.js";
import { createBullMqConnection, redisClient, } from "../redis/redisConfig.js";
const html = (otp) => `<div>
<p>
Keep this code private.
</p>
<p>
Never share this code with another person, even if they claim to be Microsoft support. They may be trying to sign in to your account.
Only enter this code in the Microsoft website or app where you requested it.
</p>

<p>
Your sign-in code is: <span style="font-size: 25px">${otp}</span>.
</p> 
<br>
<p>
This code expires in 15 minutes
If you didn't request this code, don't use it. Review your recent activity to help secure your account.
</p>

</div>`;
const OTP_SENT_KEY_TTL_SECONDS = 24 * 3600;
const processJobQueues = async (job) => {
    switch (job.name) {
        case "sendEmailJob": {
            const idempotencyId = job.id ?? createOtpJobId(job.data.email, job.data.otp);
            const sentKey = `idempotency:bullmq:${OTP_JOB_QUEQUE_NAME}:${idempotencyId}`;
            const claimed = await redisClient.set(sentKey, "sending", "EX", OTP_SENT_KEY_TTL_SECONDS, "NX");
            if (claimed !== "OK") {
                logger.info({
                    message: "Skipping duplicate OTP email job",
                    jobId: job.id,
                });
                return;
            }
            try {
                await sendEmail({
                    to: job.data.email,
                    html: html(job.data.otp),
                });
                await redisClient.set(sentKey, "sent", "EX", OTP_SENT_KEY_TTL_SECONDS);
            }
            catch (err) {
                try {
                    await redisClient.del(sentKey);
                }
                catch (cleanupErr) {
                    logger.error({
                        message: "Failed to release OTP email idempotency key",
                        jobId: job.id,
                        error: cleanupErr instanceof Error ? cleanupErr.message : cleanupErr,
                    });
                }
                throw err;
            }
            break;
        }
        default:
            logger.error({
                message: "Could not process job",
                jobName: job.name,
                jobId: job.id,
            });
    }
};
let worker = null;
export const startEmailWorker = () => {
    if (worker)
        return worker;
    worker = new Worker(OTP_JOB_QUEQUE_NAME, processJobQueues, {
        connection: createBullMqConnection("BullMQ worker"),
        prefix: OTP_JOB_QUEUE_PREFIX,
        concurrency: 10,
        lockDuration: 30_000, // 30s lease before job is considered stalled
        stalledInterval: 30_000, // Check for stalled jobs every 30s
        maxStalledCount: 2, // Fail permanently after 2 stalls (prevents poison pills)
        limiter: {
            max: 100, // Max 100 jobs...
            duration: 1000, // ...per 1 second (rate limiting)
        },
    });
    worker.on("error", (err) => {
        logger.error({ message: "BullMQ worker error", error: err.message });
    });
    worker.on("failed", (job, err) => {
        logger.error({
            message: "BullMQ job failed",
            jobId: job?.id,
            jobName: job?.name,
            attemptsMade: job?.attemptsMade,
            error: err.message,
        });
    });
    return worker;
};
export const closeEmailWorker = async () => {
    if (!worker)
        return;
    await worker.close();
    worker = null;
};
//# sourceMappingURL=bullmqWokers.js.map
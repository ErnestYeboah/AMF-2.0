import { Queue } from "bullmq";
import { createHash } from "node:crypto";
import { createBullMqConnection } from "../redis/redisConfig.js";

export const OTP_JOB_QUEQUE_NAME = "send_otp_job_queue";
export const OTP_JOB_QUEUE_PREFIX = "emailJobQueue";
export type OTP_JOB_NAME = "sendEmailJob";

export type OtpEmailPayload = {
  email: string;
  otp: string;
};

export const sendOtpEmailJobQueue = new Queue<
  OtpEmailPayload,
  void,
  OTP_JOB_NAME
>(OTP_JOB_QUEQUE_NAME, {
  connection: createBullMqConnection("BullMQ queue"),
  prefix: OTP_JOB_QUEUE_PREFIX,
  defaultJobOptions: {
    attempts: 5,
    removeOnComplete: {
      age: 24 * 3600,
      count: 1000,
    },
    removeOnFail: {
      age: 2 * 24 * 3600,
      count: 2000,
    },
    backoff: {
      delay: 2000,
      type: "exponential",
    },
  },
});

export const createOtpJobId = (
  email: string,
  otp: string,
  idempotencyKey?: string,
): string => {
  const raw = idempotencyKey
    ? `${email}:${idempotencyKey}`
    : `${email}:${otp}`;
  const digest = createHash("sha256").update(raw).digest("hex");
  return `otp-${digest}`;
};

export const closeJobQueue = async () => {
  await sendOtpEmailJobQueue.close();
};

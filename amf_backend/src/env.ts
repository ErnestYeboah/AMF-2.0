import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const nodeEnv = required("NODE_ENV");

function requiredInDevelopment(name: string): string | undefined {
  return nodeEnv === "production" ? undefined : required(name);
}

function upstashRedisUrl(): string {
  const restUrl = required("UPSTASH_REDIS_REST_URL");
  const token = required("UPSTASH_REDIS_REST_TOKEN");
  const host = new URL(restUrl).hostname;

  return `rediss://default:${encodeURIComponent(token)}@${host}:6379`;
}

const redisUrl =
  process.env.REDIS_URL ??
  (nodeEnv === "production"
    ? upstashRedisUrl()
    : required("DEVELOPMENT_REDIS_URL"));

export const env = {
  port: Number(process.env.PORT ?? 3005),
  databaseUrl: required("DATABASE_URL"),
  database: requiredInDevelopment("DB_NAME"),
  dbPort: requiredInDevelopment("DB_PORT"),
  dbUser: requiredInDevelopment("DB_USER"),
  dbPassword: requiredInDevelopment("DB_PASSWORD"),
  dbHost: requiredInDevelopment("DB_HOST"),
  nodeEnv,
  frontendUrl: required("FRONTEND_URL"),
  sessionSecret: required("SESSION_SECRET"),
  csrfSecret: required("CSRF_SECRET"),
  adminEmail: required("ADMIN_EMAIL"),
  adminRole: required("ADMIN_ROLE"),
  smtpHost: required("SMTP_HOST"),
  smtpPort: required("SMTP_PORT"),
  smtpUser: required("SMTP_USER"),
  smtpSecure: required("SMTP_SECURE"),
  smtpService: required("SMTP_SERVICE"),
  smtpPassword: required("SMTP_PASSWORD"),
  smtpMailFrom: required("MAIL_FROM"),
  cloudinarySecret: required("CLOUDINARY_SECRET"),
  cloudinaryApiKey: required("CLOUD_API_KEY"),
  cloudinaryName: required("CLOUDINARY_NAME"),
  cloudinaryUrl: required("CLOUDINARY_URL"),
  redisUrl,
};

import dotenv from "dotenv";

dotenv.config();

const toBoolean = (value, fallback = false) => {
  if (value === undefined) return fallback;
  return value === "true" || value === "1";
};

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 5000),
  databaseUrl: process.env.DATABASE_URL || "",
  databaseSsl: toBoolean(process.env.DATABASE_SSL, false),
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:5173",
  adminUploadKey: process.env.ADMIN_UPLOAD_KEY || "",
  ownerEmail: process.env.OWNER_EMAIL || "",
  smtpHost: process.env.SMTP_HOST || "",
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpSecure: toBoolean(process.env.SMTP_SECURE, false),
  smtpUser: process.env.SMTP_USER || "",
  smtpPass: process.env.SMTP_PASS || "",
  smtpFrom: process.env.SMTP_FROM || "Art Studio <no-reply@example.com>"
};

if (!env.databaseUrl) {
  // eslint-disable-next-line no-console
  console.warn("[env] DATABASE_URL is not set. Backend queries will fail until configured.");
}

if (!env.adminUploadKey) {
  // eslint-disable-next-line no-console
  console.warn("[env] ADMIN_UPLOAD_KEY is not set. Admin upload endpoint is not protected yet.");
}

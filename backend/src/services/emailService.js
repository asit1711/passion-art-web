import nodemailer from "nodemailer";
import { env } from "../config/env.js";

const isEmailConfigured = Boolean(
  env.smtpHost && env.smtpPort && env.smtpUser && env.smtpPass && env.ownerEmail
);

const transporter = isEmailConfigured
  ? nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpSecure,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass
      }
    })
  : null;

export const sendEmail = async ({ to, subject, html, text }) => {
  if (!isEmailConfigured || !transporter) {
    // eslint-disable-next-line no-console
    console.warn(`[email:skipped] subject=\"${subject}\" to=\"${to}\"`);
    return;
  }

  await transporter.sendMail({
    from: env.smtpFrom,
    to,
    subject,
    html,
    text
  });
};

export const emailStatus = {
  enabled: isEmailConfigured,
  reason: isEmailConfigured
    ? "SMTP is configured"
    : "SMTP/OWNER_EMAIL is missing. Emails are skipped until configured."
};

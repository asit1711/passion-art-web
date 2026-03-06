import { env } from "../config/env.js";
import { query } from "../config/db.js";
import { sendEmail } from "../services/emailService.js";
import { ownerContactTemplate, senderContactTemplate } from "../templates/contactTemplates.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const submitContactForm = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: "All contact fields are required." });
  }

  const insertResult = await query(
    `
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, email, subject, message, created_at
    `,
    [name, email, subject, message]
  );

  const savedMessage = insertResult.rows[0];

  await Promise.allSettled([
    sendEmail({
      to: env.ownerEmail,
      subject: `New contact inquiry: ${subject}`,
      html: ownerContactTemplate(savedMessage),
      text: `New message from ${name} (${email})`
    }),
    sendEmail({
      to: email,
      subject: "We received your message",
      html: senderContactTemplate(savedMessage),
      text: "Thank you for contacting us."
    })
  ]);

  return res.status(201).json({ message: "Message sent successfully." });
});

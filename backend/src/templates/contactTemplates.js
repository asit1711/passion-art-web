const wrapper = (title, body) => `
  <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; background: #f8fafc; border: 1px solid #d9e2ec; border-radius: 14px; overflow: hidden;">
    <div style="padding: 24px; background: linear-gradient(120deg, #334e68, #486581); color: #ffffff;">
      <h2 style="margin: 0; font-size: 24px;">${title}</h2>
    </div>
    <div style="padding: 24px; color: #243b53; line-height: 1.6;">
      ${body}
    </div>
  </div>
`;

export const ownerContactTemplate = (message) => {
  const body = `
    <p>You received a new contact request from your website.</p>
    <p><strong>Name:</strong> ${message.name}<br />
    <strong>Email:</strong> ${message.email}<br />
    <strong>Subject:</strong> ${message.subject}</p>
    <p><strong>Message</strong><br />${message.message}</p>
  `;

  return wrapper("New Contact Inquiry", body);
};

export const senderContactTemplate = (message) => {
  const body = `
    <p>Hi ${message.name},</p>
    <p>Thanks for reaching out to our studio. We received your message and will respond soon.</p>
    <p><strong>Your Subject:</strong> ${message.subject}</p>
    <p>If your request is urgent, please reply to this email directly.</p>
  `;

  return wrapper("We Received Your Message", body);
};

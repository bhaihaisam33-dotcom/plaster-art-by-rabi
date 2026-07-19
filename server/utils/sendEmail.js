import nodemailer from "nodemailer";

let transporter = null;

// Builds the transporter once, lazily, the first time an email is sent.
// If SMTP credentials aren't set in .env, every email is safely skipped
// (logged to the console) instead of crashing the request that triggered it.
const getTransporter = () => {
  if (transporter) return transporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return null;

  transporter = nodemailer.createTransport({
    host: SMTP_HOST || "smtp.gmail.com",
    port: Number(SMTP_PORT) || 587,
    secure: false,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  return transporter;
};

// Fire-and-forget — callers should NOT await-and-fail on this. Every place
// that calls sendEmail wraps it so a missing/broken SMTP config never
// breaks signup, checkout, or the contact form.
export const sendEmail = async ({ to, subject, html, replyTo }) => {
  const t = getTransporter();
  if (!t) {
    console.warn(`[email] SMTP not configured — skipped email "${subject}" to ${to}`);
    return;
  }

  await t.sendMail({
    from: `"Plaster Art by Rabi" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
    replyTo,
  });
};

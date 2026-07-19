import Contact from "../models/Contact.js";
import { sendEmail } from "../utils/sendEmail.js";

// @route POST /api/contact
export const submitContactForm = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      res.status(400);
      throw new Error("Name, email and message are required");
    }

    const entry = await Contact.create({ name, email, phone, subject, message });

    sendEmail({
      to: process.env.BUSINESS_EMAIL,
      replyTo: email,
      subject: `New contact form message: ${subject || "General Inquiry"}`,
      html: `
        <h2>New message from the website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "—"}</p>
        <p><strong>Subject:</strong> ${subject || "General Inquiry"}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br/>")}</p>
      `,
    }).catch((err) => console.error("[email] contact form email failed:", err.message));

    res.status(201).json({
      success: true,
      message: "Thank you! Your message has been received. We'll get back to you soon.",
      entry,
    });
  } catch (error) {
    next(error);
  }
};

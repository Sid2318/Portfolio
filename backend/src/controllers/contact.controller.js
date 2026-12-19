import nodemailer from "nodemailer";
import { createTransporter } from "../config/mailer.js";

/**
 * POST /api/contact
 * Validates a contact-form submission and emails it via Gmail SMTP.
 * Body: { name, email, message }
 */
export const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body || {};

    // Validate required fields
    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ error: "Name, email, and message are required" });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res
        .status(400)
        .json({ error: "Please provide a valid email address" });
    }

    // Check if email credentials are available
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
      console.error("Missing email credentials in environment variables");
      return res.status(500).json({
        error:
          "Server configuration error. Please try again later or contact directly via email.",
      });
    }

    // Get recipient email (defaults to sender email if not specified)
    const toEmail = process.env.EMAIL_RECIPIENT || process.env.EMAIL_USER;

    try {
      const transporter = createTransporter();

      const mailOptions = {
        from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
        to: toEmail,
        replyTo: email,
        subject: `Portfolio Contact: ${name}`,
        html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h2 style="color: #333; border-bottom: 1px solid #eee; padding-bottom: 10px;">New Portfolio Contact Form Submission</h2>

          <div style="margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          </div>

          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #555;">Message:</h3>
            <p style="white-space: pre-wrap;">${message.replace(/\n/g, "<br>")}</p>
          </div>

          <div style="color: #777; font-size: 12px; margin-top: 30px; border-top: 1px solid #eee; padding-top: 10px;">
            <p>This email was sent from your portfolio website contact form.</p>
          </div>
        </div>
      `,
        text: `
          Name: ${name}
          Email: ${email}

          Message:
          ${message}
        `,
      };

      const info = await transporter.sendMail(mailOptions);
      console.log("Message sent: %s", info.messageId);
      console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));

      return res.status(200).json({
        success: true,
        messageId: info.messageId,
      });
    } catch (emailError) {
      console.error("Error sending email:", emailError);
      return res
        .status(500)
        .json({ error: "Failed to send email. Please try again later." });
    }
  } catch (error) {
    console.error("Error in contact controller:", error);
    return res
      .status(500)
      .json({ error: "Failed to process your request. Please try again later." });
  }
};

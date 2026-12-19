import nodemailer from "nodemailer";

/**
 * Create a Nodemailer transporter configured for Gmail SMTP.
 * Credentials are read from environment variables:
 *   - EMAIL_USER:     the Gmail address used to send
 *   - EMAIL_PASSWORD: a Gmail App Password (not the account password)
 */
export const createTransporter = () => {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true, // Use SSL
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
    debug: true, // Enable debugging
  });
};

import nodemailer from "nodemailer";

// Create transporter for Hostinger email
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

async function verifyRecaptcha(token) {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;
  if (!secretKey || !token) return true;
  try {
    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `secret=${encodeURIComponent(secretKey)}&response=${encodeURIComponent(token)}`,
      },
    );
    const data = await response.json();
    return data.success;
  } catch (error) {
    console.error("reCAPTCHA verification error:", error);
    return true;
  }
}

function escapeHtml(str) {
  if (!str || typeof str !== "string") return str || "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      message,
      clientEmail,
      clientName,
      captchaToken,
    } = body;

    const isValidCaptcha = await verifyRecaptcha(captchaToken);
    if (!isValidCaptcha) {
      return Response.json(
        { error: "reCAPTCHA verification failed" },
        { status: 400 },
      );
    }

    const safeFirstName = escapeHtml(firstName);
    const safeLastName = escapeHtml(lastName);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeMessage = escapeHtml(message);

    // Format the form data for the admin email
    const formDataHtml = `
      <h2>New Contact Form Submission</h2>
      <h3>Contact Information</h3>
      <p><strong>First Name:</strong> ${safeFirstName || "N/A"}</p>
      <p><strong>Last Name:</strong> ${safeLastName || "N/A"}</p>
      <p><strong>Email:</strong> ${safeEmail || "N/A"}</p>
      <p><strong>Phone:</strong> ${safePhone || "N/A"}</p>
      
      <h3>Message</h3>
      <p>${safeMessage || "N/A"}</p>
    `;

    // Send email to admin
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.SMTP_USER,
      subject: "New Contact Form Submission",
      html: formDataHtml,
    });

    // Send thank you email to client
    const thankYouHtml = `
      <h2>Thank You for Contacting Us!</h2>
      <p>Dear ${clientName || "Valued Client"},</p>
      <p>We have received your message and will get back to you as soon as possible.</p>
      <h3>Your Message Details:</h3>
      <p><strong>Email:</strong> ${email || "N/A"}</p>
      <p><strong>Phone:</strong> ${phone || "N/A"}</p>
      <p><strong>Message:</strong></p>
      <p>${message || "N/A"}</p>
      <p>If you have any urgent matters, please feel free to call us at (888) 832-0605.</p>
      <p>Best regards,<br/>Webnex Designs Team</p>
    `;

    if (clientEmail) {
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: clientEmail,
        subject: "Thank You for Contacting Webnex Designs",
        html: thankYouHtml,
      });
    }

    return Response.json(
      {
        success: true,
        message: "Emails sent successfully!",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Email error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to send emails",
        error: error.message,
      },
      { status: 500 },
    );
  }
}

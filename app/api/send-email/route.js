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

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      businessEmail,
      phone,
      company,
      industry,
      appType,
      appPurpose,
      designMaterials,
      appFeatures,
      budget,
      timeline,
      clientEmail,
      clientName,
      captchaToken,
      attachments = [],
    } = body;

    // Log for debugging
    console.log("Form submission received:", {
      clientName,
      clientEmail,
      attachmentCount: attachments.length,
    });

    // Format the form data for the admin email
    const formDataHtml = `
      <h2>New Mobile App Brief Form Submission</h2>
      <h3>Company Foundation</h3>
      <p><strong>First Name:</strong> ${firstName || "N/A"}</p>
      <p><strong>Last Name:</strong> ${lastName || "N/A"}</p>
      <p><strong>Business Email:</strong> ${businessEmail || "N/A"}</p>
      <p><strong>Phone:</strong> ${phone || "N/A"}</p>
      <p><strong>Company:</strong> ${company || "N/A"}</p>
      <p><strong>Industry:</strong> ${industry || "N/A"}</p>

      <h3>App Requirements</h3>
      <p><strong>App Type:</strong> ${appType || "N/A"}</p>
      <p><strong>App Purpose:</strong> ${appPurpose || "N/A"}</p>
      <p><strong>Design Materials:</strong> ${designMaterials || "N/A"}</p>
      <p><strong>App Features:</strong> ${appFeatures || "N/A"}</p>
      <p><strong>Budget:</strong> ${budget || "N/A"}</p>
      <p><strong>Timeline:</strong> ${timeline || "N/A"}</p>

      ${
        attachments.length > 0
          ? `<p><strong>Attachments:</strong> ${attachments.length} file(s) attached</p>`
          : ""
      }
    `;

    // Send email to admin with attachments
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.SMTP_USER,
      subject: "New Mobile App Brief Form Submission",
      html: formDataHtml,
      attachments: attachments,
    });

    // Send thank you email to client
    const thankYouHtml = `
      <h2>Thank You for Your Submission!</h2>
      <p>Dear ${clientName || "Valued Client"},</p>
      <p>We have received your mobile app brief form submission. Our team will review your requirements and get back to you shortly.</p>
     
      <p>If you have any questions, feel free to reach out to us.</p>
      <p>Best regards,<br/>Webnex Designs Team</p>
    `;

    if (clientEmail) {
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: clientEmail,
        subject: "Thank You for Your Mobile App Brief Submission",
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

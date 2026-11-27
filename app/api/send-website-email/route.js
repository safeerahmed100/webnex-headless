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
      website,
      brandColors,
      projectGoals,
      targetAudience,
      selectedTypographies,
      logoStyle,
      inspiration,
      referenceText,
      selectedPages,
      specialFeatures,
      cms,
      hosting,
      maintenance,
      budget,
      timeline,
      additionalRequirements,
      clientEmail,
      clientName,
      captchaToken,
      attachments = [],
    } = body;

    // Format the form data for the admin email
    const formDataHtml = `
      <h2>New Website Design Brief Form Submission</h2>
      <h3>Company Information</h3>
      <p><strong>First Name:</strong> ${firstName || "N/A"}</p>
      <p><strong>Last Name:</strong> ${lastName || "N/A"}</p>
      <p><strong>Business Email:</strong> ${businessEmail || "N/A"}</p>
      <p><strong>Phone:</strong> ${phone || "N/A"}</p>
      <p><strong>Company:</strong> ${company || "N/A"}</p>
      <p><strong>Website:</strong> ${website || "N/A"}</p>

      <h3>Design Vision</h3>
      <p><strong>Brand Colors:</strong> ${brandColors || "N/A"}</p>
      <p><strong>Project Goals:</strong> ${projectGoals || "N/A"}</p>
      <p><strong>Target Audience:</strong> ${targetAudience || "N/A"}</p>
      <p><strong>Typography Styles:</strong> ${selectedTypographies?.join(", ") || "N/A"}</p>
      <p><strong>Logo Style:</strong> ${logoStyle || "N/A"}</p>
      <p><strong>Inspiration:</strong> ${inspiration || "N/A"}</p>
      <p><strong>Reference Websites:</strong> ${referenceText || "N/A"}</p>

      <h3>Website Structure</h3>
      <p><strong>Required Pages:</strong> ${selectedPages?.join(", ") || "N/A"}</p>
      <p><strong>Special Features:</strong> ${specialFeatures || "N/A"}</p>

      <h3>Technical Requirements</h3>
      <p><strong>CMS Preference:</strong> ${cms || "N/A"}</p>
      <p><strong>Hosting:</strong> ${hosting || "N/A"}</p>
      <p><strong>Maintenance:</strong> ${maintenance || "N/A"}</p>

      <h3>Project Details</h3>
      <p><strong>Budget:</strong> ${budget || "N/A"}</p>
      <p><strong>Timeline:</strong> ${timeline || "N/A"}</p>
      <p><strong>Additional Requirements:</strong> ${additionalRequirements || "N/A"}</p>

      ${attachments.length > 0 ? `<p><strong>Attachments:</strong> ${attachments.length} file(s) attached</p>` : ""}
    `;

    // Send email to admin with attachments
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.SMTP_USER,
      subject: "New Website Design Brief Form Submission",
      html: formDataHtml,
      attachments: attachments,
    });

    // Send thank you email to client
    const thankYouHtml = `
      <h2>Thank You for Your Submission!</h2>
      <p>Dear ${clientName || "Valued Client"},</p>
      <p>We have received your website design brief form submission. Our team will review your requirements and get back to you shortly.</p>
      <h3>Your Submission Details:</h3>
      <p><strong>Company:</strong> ${company || "N/A"}</p>
      <p><strong>Project Goals:</strong> ${projectGoals || "N/A"}</p>
      <p><strong>Budget:</strong> ${budget || "N/A"}</p>
      <p><strong>Timeline:</strong> ${timeline || "N/A"}</p>
      <p>If you have any questions, feel free to reach out to us.</p>
      <p>Best regards,<br/>Webnex Designs Team</p>
    `;

    if (clientEmail) {
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: clientEmail,
        subject: "Thank You for Your Website Design Brief Submission",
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

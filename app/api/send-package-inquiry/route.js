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
      name,
      email,
      contactNumber,
      projectDescription,
      packageName,
      packagePrice,
      clientEmail,
      clientName,
      captchaToken,
    } = body;

    // Format the form data for the admin email
    const formDataHtml = `
      <h2>New Package Inquiry Submission</h2>
      <h3>Package Information</h3>
      <p><strong>Package:</strong> ${packageName || "N/A"}</p>
      <p><strong>Price:</strong> ${packagePrice || "N/A"}</p>
      
      <h3>Client Information</h3>
      <p><strong>Name:</strong> ${name || "N/A"}</p>
      <p><strong>Email:</strong> ${email || "N/A"}</p>
      <p><strong>Contact Number:</strong> ${contactNumber || "N/A"}</p>
      
      <h3>Project Description</h3>
      <p>${projectDescription || "N/A"}</p>
    `;

    // Send email to admin
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.SMTP_USER,
      subject: `New Package Inquiry - ${packageName}`,
      html: formDataHtml,
    });

    // Send thank you email to client
    const thankYouHtml = `
      <h2>Thank You for Your Inquiry!</h2>
      <p>Dear ${clientName || "Valued Client"},</p>
      <p>We have received your inquiry for our <strong>${packageName}</strong> package and will get back to you as soon as possible.</p>
      
      <h3>Your Inquiry Details:</h3>
      <p><strong>Package:</strong> ${packageName || "N/A"}</p>
      <p><strong>Price:</strong> ${packagePrice || "N/A"}</p>
      <p><strong>Contact Number:</strong> ${contactNumber || "N/A"}</p>
      <p><strong>Project Description:</strong></p>
      <p>${projectDescription || "N/A"}</p>
      
      <p>If you have any urgent matters, please feel free to call us at (888) 832-0605.</p>
      <p>Best regards,<br/>Webnex Designs Team</p>
    `;

    if (clientEmail) {
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: clientEmail,
        subject: `Thank You for Your ${packageName} Inquiry - Webnex Designs`,
        html: thankYouHtml,
      });
    }

    return Response.json(
      {
        success: true,
        message: "Inquiry sent successfully!",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Email error:", error);
    return Response.json(
      {
        success: false,
        message: "Failed to send inquiry",
        error: error.message,
      },
      { status: 500 },
    );
  }
}

import nodemailer from "nodemailer";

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
    const { email } = body;

    if (!email || !email.includes("@")) {
      return Response.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    // Send notification to admin
    const adminHtml = `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; border-radius: 16px; overflow: hidden; border: 1px solid rgba(58, 130, 247, 0.2);">
        <div style="background: linear-gradient(135deg, #3444DA 0%, #3A82F7 100%); padding: 32px 24px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">New Newsletter Subscriber</h1>
        </div>
        <div style="padding: 32px 24px;">
          <p style="color: #e0e0e0; font-size: 16px; line-height: 1.6; margin: 0 0 16px;">A new visitor has subscribed to the Webnex Designs newsletter.</p>
          <div style="background: rgba(58, 130, 247, 0.08); border: 1px solid rgba(58, 130, 247, 0.2); border-radius: 12px; padding: 20px;">
            <p style="color: #9ca3af; font-size: 13px; margin: 0 0 4px; text-transform: uppercase; letter-spacing: 1px;">Email Address</p>
            <p style="color: #3A82F7; font-size: 18px; font-weight: 600; margin: 0;">${email}</p>
          </div>
          <p style="color: #6b7280; font-size: 13px; margin: 24px 0 0; text-align: center;">Sent from Webnex Designs Newsletter Signup</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.SMTP_USER,
      subject: `New Newsletter Subscriber: ${email}`,
      html: adminHtml,
    });

    // Send welcome email to subscriber
    const subscriberHtml = `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; border-radius: 16px; overflow: hidden; border: 1px solid rgba(58, 130, 247, 0.15);">
        <div style="background: linear-gradient(135deg, #3444DA 0%, #3A82F7 100%); padding: 40px 24px; text-align: center;">
          <img src="https://webnexdesigns.com/Images/logo.png" alt="Webnex Designs" style="height: 50px; margin-bottom: 16px;" />
          <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">Welcome Aboard!</h1>
          <p style="color: rgba(255,255,255,0.85); font-size: 16px; margin: 12px 0 0;">You're now part of the Webnex Designs community.</p>
        </div>
        <div style="padding: 32px 24px;">
          <p style="color: #e0e0e0; font-size: 16px; line-height: 1.7; margin: 0 0 20px;">
            Thank you for subscribing to our newsletter! You'll be the first to hear about our latest projects, design insights, industry trends, and exclusive offers.
          </p>
          <p style="color: #e0e0e0; font-size: 16px; line-height: 1.7; margin: 0 0 24px;">
            At Webnex Designs, we're passionate about creating premium digital experiences that help brands stand out. Stay tuned for inspiration delivered straight to your inbox.
          </p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="https://webnexdesigns.com" style="display: inline-block; background: linear-gradient(135deg, #3444DA 0%, #3A82F7 100%); color: #ffffff; text-decoration: none; padding: 14px 36px; border-radius: 50px; font-size: 15px; font-weight: 600; letter-spacing: 0.3px;">
              Explore Our Work
            </a>
          </div>
          <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.08); margin: 24px 0;" />
          <p style="color: #6b7280; font-size: 13px; text-align: center; margin: 0; line-height: 1.6;">
            Webnex Designs — Premium Digital Branding & Development<br/>
            <a href="https://webnexdesigns.com" style="color: #3A82F7; text-decoration: none;">webnexdesigns.com</a>
          </p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: email,
      subject: "Welcome to Webnex Designs Newsletter!",
      html: subscriberHtml,
    });

    return Response.json(
      { success: true, message: "Successfully subscribed!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Newsletter email error:", error);
    return Response.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
        error: error.message,
      },
      { status: 500 },
    );
  }
}

import nodemailer from "nodemailer"
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    // // 🔐 Configure SMTP
    // const transporter = nodemailer.createTransport({
    //   service: 'gmail',
    //   auth: {
    //     user: process.env.SMTP_USER,
    //     pass: process.env.SMTP_PASS, // App password (not normal password)
    //   },
    // });

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    // 📩 Mail content
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.TO_EMAIL,
      subject: ` New Message from ${name} | Portfolio`,
      replyTo: email,

      html: `
  <div style="font-family: Arial, sans-serif; background:#0f172a; padding:30px;">
    
    <div style="max-width:600px; margin:auto; background:#111827; padding:25px; border-radius:12px; color:#e5e7eb; border:1px solid #1f2937;">
      
      <h2 style="color:#60a5fa; margin-bottom:10px;">
        New Portfolio Message 
      </h2>

      <p style="color:#9ca3af; font-size:14px; margin-bottom:20px;">
        You received a new message from your portfolio website.
      </p>

      <div style="background:#1f2937; padding:15px; border-radius:10px; margin-bottom:15px;">
        <p><strong style="color:#ffffff;">Name:</strong> ${name}</p>
        <p><strong style="color:#ffffff;">Email:</strong> ${email}</p>
      </div>

      <div style="background:#1f2937; padding:15px; border-radius:10px;">
        <p style="color:#ffffff; font-weight:bold; margin-bottom:8px;">
          Message:
        </p>
        <p style="color:#d1d5db; line-height:1.6;">
          ${message}
        </p>
      </div>

      <hr style="margin:20px 0; border-color:#374151;" />

      <p style="font-size:12px; color:#6b7280;">
        Sent via <b>Portfolio Contact System</b> • Synix
      </p>
    </div>
  </div>
  `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
import { Resend } from "resend";
import { ContactFormEmail } from "@/emails/contact-form";
import { NextResponse } from "next/server";
import { validateEmail } from "@/lib/email-validation.server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { firstName, lastName, email, subject, message } = await req.json();

    if (!firstName || !lastName || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const emailCheck = await validateEmail(email);
    if (!emailCheck.valid) {
      return NextResponse.json(
        { error: "Invalid email", code: emailCheck.code, suggestion: emailCheck.suggestion },
        { status: 400 }
      );
    }

    const data = await resend.emails.send({
      from: "Portfolio Contact <portfolio@notify.ditolab.com>",
      to: ["business@ditolab.com"],
      replyTo: emailCheck.email,
      subject: `New Contact Form Submission: ${subject}`,
      react: ContactFormEmail({
        firstName,
        lastName,
        email: emailCheck.email,
        subject,
        message,
      }),
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}

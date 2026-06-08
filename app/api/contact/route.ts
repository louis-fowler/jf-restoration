import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const { name, email, phone, subject, message } = await req.json();

  const { data, error } = await resend.emails.send({
    from: "John Fowler Restoration <onboarding@resend.dev>",
    to: ["louis.fowler@gmail.com"],
    // to: ["johngrey.fowler@gmail.com"],
    replyTo: email,
    subject: `Enquiry: ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "—"}\n\n${message}`,
  });

  if (error) {
    return NextResponse.json(error, { status: 400 });
  }

  return NextResponse.json(data, { status: 200 });
}

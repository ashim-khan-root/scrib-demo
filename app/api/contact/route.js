import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, email, subject, message } = await req.json();

    console.log("📩 New Contact Form Submission:", {
      name,
      email,
      subject,
      message,
    });

    return NextResponse.json({ message: "Message received successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

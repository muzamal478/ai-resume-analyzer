import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { name, email, message } = data;

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, message: "All fields are required" }, { status: 400 });
    }

    // Here you can integrate with email or database
    console.log("Contact Form Submitted:", data);

    return NextResponse.json({ success: true, message: "Message received successfully!" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: "Failed to send message" }, { status: 500 });
  }
}

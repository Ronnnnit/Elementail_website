import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // Server-side validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "Name is required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "Project vision message is required." },
        { status: 400 }
      );
    }

    // Lead payload logging / email persistence setup
    const leadPayload = {
      timestamp: new Date().toISOString(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : "N/A",
      service: service || "Performance Marketing",
      message: message.trim(),
      targetEmail: "hello@elementail.in",
    };

    console.log("[Elementail Lead Received]:", JSON.stringify(leadPayload, null, 2));

    // Optional webhook or nodemailer trigger can be attached via process.env.LEAD_WEBHOOK_URL
    if (process.env.LEAD_WEBHOOK_URL) {
      await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadPayload),
      }).catch((err) => console.error("Webhook notification error:", err));
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out! Strategy session request received successfully.",
        leadId: `lead_${Date.now()}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact submission:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error processing lead." },
      { status: 500 }
    );
  }
}

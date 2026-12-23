import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const PLANS = ["Monthly SIP", "One-time investment", "Not sure yet"];

function clean(input: unknown) {
  return String(input ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .trim();
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = clean(body.name);
    const plan = String(body.plan ?? "");
    // Accept 98765 43210, 09876543210 and +91 98765 43210.
    const phone = String(body.phone ?? "")
      .replace(/\D/g, "")
      .replace(/^(?:91|0)(?=\d{10}$)/, "");

    if (!name || name.length > 100) {
      return NextResponse.json({ message: "Please enter your name." }, { status: 400 });
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json({ message: "Please enter a valid 10-digit mobile number." }, { status: 400 });
    }
    if (!PLANS.includes(plan)) {
      return NextResponse.json({ message: "Please choose how you want to invest." }, { status: 400 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "StockTech Investments <admin@stocktechinvestments.com>",
      to: ["stocktechinvestments@gmail.com"],
      subject: "New mutual fund enquiry (ad page)",
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2>New mutual fund enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Mobile:</strong> ${phone}</p>
          <p><strong>Wants to invest by:</strong> ${plan}</p>
          <p>Sent from the mutual fund ad page of the website.</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend API Error:", error);
      return NextResponse.json({ message: "Failed to send. Please try again later." }, { status: 500 });
    }
    return NextResponse.json({ message: "Thank you. We will call you soon." }, { status: 200 });
  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json({ message: "Internal server error. Please try again later." }, { status: 500 });
  }
}

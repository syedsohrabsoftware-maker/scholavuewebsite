import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ success: false, error: "Email is required" }, { status: 400 });
    }

    // Aapko (Admin ko) notification bhej rahe hain
    const emailResponse = await resend.emails.send({
      from: "ScholaVue Alerts <onboarding@resend.dev>", 
      to: process.env.CONTACT_EMAIL as string, // syedsohrab.software@gmail.com
      subject: `🎉 New Newsletter Subscriber: ${email}`,
      html: `
        <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
            <div style="background: #6366f1; padding: 30px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: bold;">New Subscriber! 🚀</h1>
            </div>
            <div style="padding: 30px; text-align: center;">
              <p style="color: #64748b; font-size: 16px; margin-bottom: 10px;">Someone just subscribed to the ScholaVue Newsletter:</p>
              <div style="background-color: #f8fafc; border: 1px dashed #cbd5e1; padding: 15px; border-radius: 8px; display: inline-block;">
                <strong style="color: #0f172a; font-size: 18px;">${email}</strong>
              </div>
              <p style="color: #94a3b8; font-size: 12px; margin-top: 20px;">Add this email to your marketing list or database.</p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: "Subscribed successfully" });

  } catch (error) {
    console.error("Subscribe API Error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
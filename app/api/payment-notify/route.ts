import { NextResponse } from "next/server";
import { Resend } from "resend";

// Ensure your .env.local has RESEND_API_KEY and CONTACT_EMAIL
const resend = new Resend(process.env.RESEND_API_KEY);

// 1. TypeScript interface for strict type safety
interface PaymentRequestBody {
  planName: string;
  amount: number | string;
  billingCycle: string;
  timestamp: string;
}

export async function POST(req: Request) {
  try {
    const body: PaymentRequestBody = await req.json();
    const { planName, amount, billingCycle, timestamp } = body;

    // 2. Basic Validation: Block empty or invalid requests
    if (!planName || !amount || !billingCycle) {
      return NextResponse.json(
        { success: false, error: "Missing required payment details." },
        { status: 400 }
      );
    }

    // 3. Send the Premium Email
    const emailResponse = await resend.emails.send({
      from: "ScholaVue Alerts <onboarding@resend.dev>", // Production me apna verified domain use karein
      to: process.env.CONTACT_EMAIL as string,
      subject: `⚡ Action Required: New QR Payment of ₹${amount} (${planName} Plan)`,
      html: `
        <div style="font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #fafafa; padding: 20px;">
          <div style="background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01);">
            
            <div style="background: #0f172a; padding: 32px 24px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -0.5px;">Payment Verification Required</h1>
              <p style="color: #94a3b8; margin: 8px 0 0 0; font-size: 14px; font-weight: 500;">A user has claimed a successful QR payment.</p>
            </div>

            <div style="padding: 32px 24px;">
              <h3 style="color: #0f172a; margin: 0 0 20px 0; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Transaction Details</h3>
              
              <div style="background-color: #f8fafc; border-radius: 12px; padding: 20px; margin-bottom: 24px; border: 1px solid #f1f5f9;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 8px 0; color: #64748b; font-size: 14px; font-weight: 500;">Selected Plan</td>
                    <td style="padding: 8px 0; color: #0f172a; font-size: 15px; font-weight: 600; text-align: right;">${planName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #64748b; font-size: 14px; font-weight: 500;">Billing Cycle</td>
                    <td style="padding: 8px 0; color: #0f172a; font-size: 15px; font-weight: 600; text-align: right;">${billingCycle}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #64748b; font-size: 14px; font-weight: 500;">Amount Expected</td>
                    <td style="padding: 8px 0; color: #10b981; font-size: 18px; font-weight: 700; text-align: right;">₹${amount}</td>
                  </tr>
                </table>
              </div>

              <div style="background-color: #fffbeb; border-left: 4px solid #f59e0b; border-radius: 6px; padding: 16px;">
                <p style="margin: 0; color: #92400e; font-size: 14px; line-height: 1.6;">
                  <strong>Next Step:</strong> Check your bank or UPI app to confirm the receipt of <strong>₹${amount}</strong>. Once verified, you can manually activate this institution's account.
                </p>
              </div>
              
              <p style="margin: 24px 0 0 0; color: #64748b; font-size: 12px; text-align: center;">Action triggered at: ${timestamp}</p>
            </div>
            
            <div style="background-color: #f1f5f9; padding: 16px; text-align: center; border-top: 1px solid #e2e8f0;">
              <p style="margin: 0; color: #64748b; font-size: 12px; font-weight: 500;">ScholaVue Admin Alerts</p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      { success: true, message: "Admin notification sent successfully." }, 
      { status: 200 }
    );

  } catch (error) {
    console.error("Payment Notification API Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error while sending notification." }, 
      { status: 500 }
    );
  }
}
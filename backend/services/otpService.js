// services/otpService.js
import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// ✅ Format phone number to E.164
function formatPhoneNumber(phone) {
  if (!phone) throw new Error("❌ Phone number is required");
  if (phone.startsWith("+")) return phone; // already in E.164
  return `+91${phone}`; // Default India code
}

export async function sendOtp(phone, otp) {
  try {
    const formattedPhone = formatPhoneNumber(phone);
    console.log("📤 Sending OTP:", otp, "to:", formattedPhone);

    const message = await client.messages.create({
      body: `Your OTP code is ${otp}`,
      from: process.env.TWILIO_PHONE, // ✅ use env variable
      to: formattedPhone
    });

    console.log("✅ OTP SMS sent:", {
      sid: message.sid,
      status: message.status,
      to: message.to,
    });

    return { status: "sent", sid: message.sid, to: formattedPhone };
  } catch (err) {
    console.error("❌ Twilio SMS error:", err.code, err.message);
    throw new Error(`Failed to send OTP via SMS. Code: ${err.code} - ${err.message}`);
  }
}




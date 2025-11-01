import { NextResponse } from "next/server";
import crypto from "crypto";
import { Resend } from "resend";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    await connectDB();

    const { email } = await req.json();

    // 1️⃣ Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    // 2️⃣ Generate secure token and expiry
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpires = Date.now() + 10 * 60 * 1000; // expires in 10 minutes

    user.resetToken = resetToken;
    user.resetTokenExpires = resetTokenExpires;
    await user.save({ validateBeforeSave: false });

    // 3️⃣ Link structure: dynamic route version ✅
const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;

    // 4️⃣ Send email with Resend
    await resend.emails.send({
      from: "Fyt AI <onboarding@resend.dev>",
      to: email,
      subject: "Reset your Fyt password",
      html: `
        <p>Hello ${user.fullName},</p>
        <p>Click the button below to reset your password:</p>
        <a href="${resetUrl}"
           style="display:inline-block;padding:10px 20px;background:#16a34a;color:white;border-radius:5px;text-decoration:none;">
           Reset Password
        </a>
        <p>This link expires in 10 minutes.</p>
      `,
    });

    return NextResponse.json({ message: "Password reset link sent successfully!" });
  } catch (err) {
    console.error("Forgot password error:", err);
    return NextResponse.json({ message: "Server error." }, { status: 500 });
  }
}

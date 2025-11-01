// src/app/api/reset-password/route.ts

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    await connectDB();
    const { token, newPassword } = await req.json();

    if (!token || !newPassword) {
      return NextResponse.json({ message: "Invalid request" }, { status: 400 });
    }

    const user = await User.findOne({
      resetToken: token,
      resetTokenExpires: { $gt: Date.now() },
    });

    if (!user) {
      return NextResponse.json(
        { message: "Invalid or expired link" },
        { status: 400 }
      );
    }

    // hash password
    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;

    // clear reset fields
    user.resetToken = undefined;
    user.resetTokenExpires = undefined;

    // save without re-validating other fields like fullName
    await user.save({ validateBeforeSave: false });

    return NextResponse.json({ message: "Password reset successful!" });
  } catch (err) {
    console.error("Reset password error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import connectMongo from "@/lib/mongodb"; // your mongoose connection file
import User from "@/models/User"; // your User model

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ success: false, message: "Email required" }, { status: 400 });
    }

    await connectMongo();

    const user = await User.findOneAndDelete({ email });

    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    console.error("❌ Delete user error:", error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}

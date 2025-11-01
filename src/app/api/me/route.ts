import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET(req: Request) {
  const cookieHeader = req.headers.get("cookie");
  if (!cookieHeader) return NextResponse.json({ loggedIn: false, message: "No cookie" });

  // Parse cookies
  const cookies = Object.fromEntries(cookieHeader.split("; ").map(c => c.split("=")));
  const token = cookies.fyt_token;

  if (!token) return NextResponse.json({ loggedIn: false, message: "No token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    return NextResponse.json({ loggedIn: true, user: decoded });
  } catch (err) {
    return NextResponse.json({ loggedIn: false, message: "Invalid or expired token" });
  }
}

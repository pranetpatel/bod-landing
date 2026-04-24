import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email } = body;

  if (!email || typeof email !== "string" || !email.includes("@")) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  console.log(`[BOS Early Access] New signup: ${email} at ${new Date().toISOString()}`);

  return NextResponse.json({ success: true });
}

export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, mobile, profile } = body;

    if (!name || !email || !mobile || !profile) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    await db.execute(
      "INSERT INTO enquiries (name, email, mobile, profile) VALUES (?, ?, ?, ?)",
      [name, email, mobile, profile]
    );

    return NextResponse.json({
      message: "Enquiry submitted successfully!",
    });
  } catch (error) {
    console.error("DB Error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

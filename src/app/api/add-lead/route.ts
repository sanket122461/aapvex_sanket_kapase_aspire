export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, mobile, profile } = body;

    if (!name || !email || !mobile) {
      return NextResponse.json(
        { error: "Name, email and mobile are required" },
        { status: 400 }
      );
    }

    const [result] = await db.execute(
      "INSERT INTO enquiries (name, email, mobile, profile, created_at) VALUES (?, ?, ?, ?, NOW())",
      [name, email, mobile, profile || ""]
    );

    return NextResponse.json({
      status: true,
      message: "Lead added successfully",
      leadId: (result as any).insertId,
    });
  } catch (err) {
    console.error("DB Error:", err);
    return NextResponse.json(
      { error: "Failed to add lead" },
      { status: 500 }
    );
  }
}

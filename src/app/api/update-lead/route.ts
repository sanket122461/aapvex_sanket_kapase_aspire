export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, name, email, mobile, profile } = body;

    if (!id || !name || !email || !mobile) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    await db.execute(
      "UPDATE enquiries SET name = ?, email = ?, mobile = ?, profile = ? WHERE id = ?",
      [name, email, mobile, profile || "", id]
    );

    return NextResponse.json({ status: true, message: "Lead updated" });
  } catch (err) {
    console.error("DB Error:", err);
    return NextResponse.json({ error: "Failed to update lead" }, { status: 500 });
  }
}

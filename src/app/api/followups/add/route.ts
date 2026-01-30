export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { lead_id, note, next_followup_date } = await req.json();

    if (!lead_id || !note) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    await db.execute(
      "INSERT INTO followups (lead_id, note, next_followup_date) VALUES (?, ?, ?)",
      [lead_id, note, next_followup_date || null]
    );

    return NextResponse.json({ status: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to add follow-up" }, { status: 500 });
  }
}

export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { id, user } = await req.json();

    //  Do NOT allow re-pick
    const [rows]: any = await db.execute(
      "SELECT is_viewed FROM enquiries WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    if (rows[0].is_viewed === 1) {
      return NextResponse.json({ locked: true });
    }

    //  Pick only once
    await db.execute(
      `UPDATE enquiries 
       SET is_viewed = 1, picked_by = ?, picked_at = NOW()
       WHERE id = ?`,
      [user, id]
    );

    return NextResponse.json({ status: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

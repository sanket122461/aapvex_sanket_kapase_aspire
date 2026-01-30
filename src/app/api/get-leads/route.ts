export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const [rows] = await db.execute(`
      SELECT 
        e.id,
        e.name,
        e.email,
        e.mobile,
        e.profile,
        e.created_at,
        e.is_viewed,
        e.picked_by,
        e.picked_at,
        COUNT(f.id) AS followup_count
      FROM enquiries e
      LEFT JOIN followups f ON f.lead_id = e.id
      GROUP BY e.id
      ORDER BY e.id DESC
    `);

    return NextResponse.json({ leads: rows });
  } catch (err) {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

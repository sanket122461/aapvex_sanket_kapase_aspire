export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const leadId = req.nextUrl.searchParams.get("lead_id");

  if (!leadId) {
    return NextResponse.json({ followups: [] });
  }

  const [rows] = await db.execute(
    "SELECT * FROM followups WHERE lead_id = ? ORDER BY id DESC",
    [leadId]
  );

  return NextResponse.json({ followups: rows });
}

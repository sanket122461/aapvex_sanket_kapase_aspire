export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    await db.execute("DELETE FROM enquiries WHERE id = ?", [id]);

    return NextResponse.json({ status: true, message: "Lead deleted" });
  } catch (err) {
    console.error("DB Error:", err);
    return NextResponse.json({ error: "Failed to delete lead" }, { status: 500 });
  }
}

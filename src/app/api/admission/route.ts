export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import mysql from "mysql2/promise";
import { db } from "@/lib/db";


export async function GET() {
  try {
    const conn = await mysql.createConnection(db);

    const [rows] = await conn.execute(`
      SELECT 
        id,
        created_at,
        name,
        email,
        mobile,
        subject,
        faculty,
        photo
      FROM admissions
      ORDER BY id DESC
    `);

    await conn.end();

    return NextResponse.json({ status: true, data: rows });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { status: false, message: "Failed to fetch admissions" },
      { status: 500 }
    );
  }
}

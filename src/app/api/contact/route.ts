// export const runtime = "nodejs";  // IMPORTANT: Allows Node.js APIs

// import { NextResponse } from "next/server";
// import { db } from "@/lib/db";

// export async function POST(req: Request) {
//   try {
//     const { name, email, phone, message } = await req.json();

//     await db.execute(
//       "INSERT INTO contact_enquiries (name, email, phone, message) VALUES (?, ?, ?, ?)",
//       [name, email, phone, message]
//     );

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json({ success: false }, { status: 500 });
//   }
// }

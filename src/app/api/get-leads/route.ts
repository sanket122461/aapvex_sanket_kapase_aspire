// import { NextRequest, NextResponse } from "next/server";
// import mysql from "mysql2/promise";

// const dbConfig = {
//   host: "localhost",
//   user: "root",
//   password: "", // your DB password
//   database: "apvex",
// };

// export async function GET(req: NextRequest) {
//   try {
//     const conn = await mysql.createConnection(dbConfig);

//     const [rows] = await conn.execute(
//       "SELECT id, name, email, mobile, profile, created_at FROM enquiries ORDER BY id DESC"
//     );

//     await conn.end();

//     return NextResponse.json({ leads: rows });
//   } catch (err) {
//     console.error(err);
//     return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
//   }
// }

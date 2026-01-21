// import { NextRequest, NextResponse } from "next/server";
// import mysql from "mysql2/promise";

// // MySQL connection configuration
// const dbConfig = {
//   host: "localhost",
//   user: "root",
//   password: "", // put your DB password
//   database: "apvex", // your database name
// };

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json();
//     const { name, email, mobile, profile } = body;

//     if (!name || !email || !mobile || !profile) {
//       return NextResponse.json({ error: "All fields are required" }, { status: 400 });
//     }

//     const conn = await mysql.createConnection(dbConfig);

//     await conn.execute(
//       "INSERT INTO enquiries (name, email, mobile, profile) VALUES (?, ?, ?, ?)",
//       [name, email, mobile, profile]
//     );

//     await conn.end();

//     return NextResponse.json({ message: "Enquiry submitted successfully!" });
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
//   }
// }

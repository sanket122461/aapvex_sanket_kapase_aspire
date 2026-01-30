export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  const formData = await req.formData();

  const uploadDir = path.join(process.cwd(), "public/uploads");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

  const saveFile = async (file: any) => {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = Date.now() + "_" + file.name;
    fs.writeFileSync(path.join(uploadDir, filename), new Uint8Array(bytes));
    return `/uploads/${filename}`;
  };

  const photo = await saveFile(formData.get("student_photo"));
  const idproof = await saveFile(formData.get("studentid_proof"));

  const conn = await mysql.createConnection(db);

  const [result]: any = await conn.execute(
    `INSERT INTO aapvex_admissions
     (name,emailid,mobileno,subject,address,city,state,country,gender,Dob,
      faculty_name,domain_experience,duration,joiningdate,endingdate,
      student_photo,studentid_proof,admission_status,refundAmt,
      exam_status,certificate,Pay,PaidAMT)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    [
      formData.get("name"),
      formData.get("emailid"),
      formData.get("mobileno"),
      formData.get("subject"),
      formData.get("address"),
      formData.get("city"),
      formData.get("state"),
      formData.get("country"),
      formData.get("gender"),
      formData.get("Dob"),
      formData.get("faculty_name"),
      formData.get("domain_experience"),
      formData.get("duration"),
      formData.get("joiningdate"),
      formData.get("endingdate"),
      photo,
      idproof,
      formData.get("admission_status"),
      formData.get("refundAmt"),
      formData.get("exam_status"),
      formData.get("certificate"),
      formData.get("Pay"),
      formData.get("PaidAMT"),
    ]
  );

  return NextResponse.json({ success: true, id: result.insertId });
}

"use client";

import { useEffect, useState } from "react";

export default async function PrintAdmission({ params }: any) {
  const res = await fetch(`http://localhost:3000/api/aapvex-admission/${params.id}`, { cache: "no-store" });
  const data = await res.json();

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Admission Form</h1>

      <p><b>Name:</b> {data.name}</p>
      <p><b>Course:</b> {data.subject}</p>
      <p><b>Mobile:</b> {data.mobileno}</p>
      <p><b>Fees Paid:</b> ₹{data.PaidAMT}</p>

      <button
        onClick={() => window.print()}
        className="mt-6 bg-black text-white px-6 py-2"
      >
        Print
      </button>
    </div>
  );
}

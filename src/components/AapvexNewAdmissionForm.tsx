"use client";

import { useState } from "react";

export default function NewAdmission() {
  const [loading, setLoading] = useState(false);

  const submit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    const res = await fetch("/api/aapvex-admission", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (data.success) {
      window.location.href = `/aapvex/admission-print/${data.id}`;
    } else {
      alert("Error saving admission");
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white py-40 rounded shadow grid grid-cols-3 gap-4"
      encType="multipart/form-data"
    >
      {/* BASIC DETAILS */}
      <input name="name" placeholder="Student Name" className="border p-2" required />
      <input name="emailid" placeholder="Email" className="border p-2" />
      <input name="mobileno" placeholder="Mobile" className="border p-2" required />

      <input name="subject" placeholder="Course / Subject" className="border p-2" />
      <input name="faculty_name" placeholder="Faculty Name" className="border p-2" />
      <input name="domain_experience" placeholder="Domain Experience" className="border p-2" />

      {/* ADDRESS */}
      <input name="address" placeholder="Address" className="border p-2 col-span-2" />
      <input name="city" placeholder="City" className="border p-2" />
      <input name="state" placeholder="State" className="border p-2" />
      <input name="country" placeholder="Country" className="border p-2" />

      {/* PERSONAL */}
      <select name="gender" className="border p-2">
        <option value="">Gender</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>

      <input type="date" name="Dob" className="border p-2" />

      {/* COURSE */}
      <input name="duration" placeholder="Duration (eg: 6 Months)" className="border p-2" />
      <input type="date" name="joiningdate" className="border p-2" />
      <input type="date" name="endingdate" className="border p-2" />

      {/* FEES */}
      <select name="Pay" className="border p-2">
        <option value="Unpaid">Unpaid</option>
        <option value="Partial">Partial</option>
        <option value="Paid">Paid</option>
      </select>

      <input type="number" name="PaidAMT" placeholder="Paid Amount" className="border p-2" />
      <input type="number" name="refundAmt" placeholder="Refund Amount" className="border p-2" />

      {/* ADMIN */}
      <select name="admission_status" className="border p-2">
        <option>Pending</option>
        <option>Active</option>
        <option>Completed</option>
        <option>Cancelled</option>
      </select>

      <select name="exam_status" className="border p-2">
        <option>Not Started</option>
        <option>Passed</option>
        <option>Failed</option>
      </select>

      <select name="certificate" className="border p-2">
        <option>No</option>
        <option>Yes</option>
      </select>

      {/* FILES */}
      <input type="file" name="student_photo" className="border p-2" required />
      <input type="file" name="studentid_proof" className="border p-2" required />

      <div className="col-span-3">
        <button
          disabled={loading}
          className="bg-indigo-600 text-white px-10 py-2 rounded"
        >
          {loading ? "Saving..." : "Create Admission"}
        </button>
      </div>
    </form>
  );
}

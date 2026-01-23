"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditLeadPage() {
  const router = useRouter();
  const pathname = usePathname();
  const id = pathname.split("/").pop(); // get ID from URL

  const [form, setForm] = useState({ name: "", email: "", mobile: "", profile: "" });
  const [error, setError] = useState("");

  // Load lead details
  useEffect(() => {
    const fetchLead = async () => {
      const res = await fetch("/api/get-leads");
      const data = await res.json();
      const lead = data.leads.find((l: any) => l.id.toString() === id);
      if (lead) setForm({ name: lead.name, email: lead.email, mobile: lead.mobile, profile: lead.profile });
    };
    fetchLead();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/update-lead", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...form }),
      });

      const data = await res.json();

      if (res.ok && data.status) {
        router.push("/admin/leads");
      } else {
        setError(data.error || "Failed to update lead");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold text-center">Edit Lead</h2>
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required className="w-full border px-4 py-2 rounded-lg" />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required className="w-full border px-4 py-2 rounded-lg" />
        <input name="mobile" placeholder="Mobile" value={form.mobile} onChange={handleChange} required className="w-full border px-4 py-2 rounded-lg" />
        <input name="profile" placeholder="Profile" value={form.profile} onChange={handleChange} className="w-full border px-4 py-2 rounded-lg" />

        <div className="flex gap-3">
          <button type="submit" className="flex-1 bg-primary text-white py-2 rounded-lg">Update</button>
          <button type="button" onClick={() => router.back()} className="flex-1 bg-gray-300 py-2 rounded-lg">Cancel</button>
        </div>
      </form>
    </div>
  );
}

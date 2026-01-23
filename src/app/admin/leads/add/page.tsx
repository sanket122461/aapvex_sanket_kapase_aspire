"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AddLeadPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    profile: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/add-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/admin/leads");
      } else {
        setError(data.error || "Failed to add lead");
      }
    } catch (err) {
      setError("Server error");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Add Lead</h2>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded-lg"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded-lg"
        />

        <input
          name="mobile"
          placeholder="Mobile"
          value={form.mobile}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded-lg"
        />

        <input
          name="profile"
          placeholder="Profile"
          value={form.profile}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded-lg"
        />

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-primary text-white py-2 rounded-lg"
          >
            Save
          </button>

          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 bg-gray-300 py-2 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

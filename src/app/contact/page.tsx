"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setMsg("Message sent successfully!");
      setForm({ name: "", email: "", phone: "", message: "" });
    } else {
      setMsg("Something went wrong!");
    }
  };

  return (
    <main className="pt-12 pb-12">
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto mt-20">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="border p-2 w-full" required />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="border p-2 w-full" required />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="border p-2 w-full" required />
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" className="border p-2 w-full" required />
        <button type="submit" className="bg-teal-600 text-white p-2 w-full">Send</button>
        {msg && <p className="text-green-600">{msg}</p>}
      </form>
    </main>
  );
}

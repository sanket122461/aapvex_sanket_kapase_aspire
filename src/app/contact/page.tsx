"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [msg, setMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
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
    <main className="bg-gray-50 pt-32 pb-16 px-4">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* ROW 1 : FORM + DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

          {/* LEFT : CONTACT FORM */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-[#0b1444] mb-8">
              Get in Touch
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="border p-4 w-full rounded-md"
                required
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="border p-4 w-full rounded-md"
                required
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="border p-4 w-full rounded-md"
                required
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows={4}
                className="border p-4 w-full rounded-md"
                required
              />

              <button
                type="submit"
                className="bg-teal-600 hover:bg-teal-700 text-white p-4 w-full rounded-md font-semibold"
              >
                Send Message
              </button>

              {msg && (
                <p className="text-green-600 text-center font-medium">{msg}</p>
              )}
            </form>
          </div>

          {/* RIGHT : CONTACT DETAILS */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-[#0b1444] mb-4">
              Contact Details
            </h2>

            <p className="mb-3">
              <strong>Training Center Name:</strong><br />
              AAPVEX Technologies
            </p>

            <p className="mb-3">
              <strong>Location:</strong><br />
              Ratndeep Society, Dange Chowk,<br />
              Pune, Maharashtra, India
            </p>

            <p className="mb-3">
              <strong>Call / WhatsApp:</strong><br />
              +91 XXXXXXXXXX<br />
              <span className="text-sm text-gray-500">
                (Available Mon–Sat | 10 AM – 6.30 PM)
              </span>
            </p>

            <p className="mb-3">
              <strong>Email:</strong><br />
              info@aapvex.com
            </p>

            <p className="bg-blue-50 border-l-4 border-blue-600 p-3 text-sm mt-4">
              💡 <strong>Tip:</strong> Get fastest response on WhatsApp.
            </p>

            <div className="mt-6 text-gray-600">
              <h3 className="font-semibold mb-2">
                Visit Our Training Center
              </h3>
              <ul className="list-disc pl-5">
                <li>Face to Face discussion and counselling will clear your all Queries</li>
                <li>Book <strong>free Demo class</strong> for more clarity about teaching</li>
              </ul>
            </div>
          </div>

        </div>

        {/* ROW 2 : FULL WIDTH MAP */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <iframe
            src="https://www.google.com/maps?q=Dange%20Chowk%20Pune&output=embed"
            width="100%"
            height="350"
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </main>
  );
}

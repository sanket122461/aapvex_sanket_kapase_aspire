"use client";

import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  ChevronDown,
} from "lucide-react";

/* ---------------- Animated Input ---------------- */
function AnimatedInput({
  placeholders,
  icon: Icon,
  type = "text",
}: {
  placeholders: string[];
  icon: any;
  type?: string;
}) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = placeholders[index];
    let timeout: any;

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => {
        setText(current.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 90);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setText(current.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 50);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1200);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setIndex((index + 1) % placeholders.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, index, placeholders]);

  return (
    <div className="flex items-center border border-orange-300 rounded-full px-5 py-3 bg-white shadow-sm">
      <Icon className="text-orange-500 mr-3" />
      <input
        type={type}
        placeholder={text}
        className="w-full bg-transparent outline-none text-gray-800 placeholder-gray-400"
      />
    </div>
  );
}

/* ---------------- Main Section ---------------- */
export default function RequestCallbackWhite() {
  return (
    <section className="bg-white py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-100 via-transparent to-orange-100" />

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* LEFT CONTENT */}
        <div className="text-gray-900">
          <h2 className="text-4xl font-bold leading-snug mb-6">
            Invest In Your Future With{" "}
            <span className="text-orange-500">Skills That Matter.</span>
          </h2>

          <p className="text-gray-600 mb-10 leading-relaxed">
            Investing in the right skills at the right place paves the way for
            long-term career success and growth. AAPVEX Institute equips
            you with industry-relevant expertise, ensuring you stay ahead in an
            evolving job market.
          </p>

          <div className="space-y-6">
            <div className="bg-white border border-orange-200 rounded-xl p-5 shadow-sm">
              <h4 className="font-semibold mb-2">Career Support</h4>
              <p className="text-gray-600 text-sm">
                Resume building, interview coaching, and job placement support.
              </p>
            </div>

            <div className="bg-white border border-orange-200 rounded-xl p-5 shadow-sm">
              <h4 className="font-semibold mb-2">
                Recognized Certification
              </h4>
              <p className="text-gray-600 text-sm">
                Globally recognized certifications to boost employability.
              </p>
            </div>

            <div className="bg-white border border-orange-200 rounded-xl p-5 shadow-sm">
              <h4 className="font-semibold mb-2">Company Tie-Ups</h4>
              <p className="text-gray-600 text-sm">
                Exclusive job opportunities with top companies.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white border border-orange-300 rounded-3xl p-10 shadow-xl">
          <h3 className="text-3xl font-bold text-orange-500 mb-8 text-center">
            Request Call Back
          </h3>

          <form className="space-y-5">
            <AnimatedInput
              icon={User}
              placeholders={["Your Name", "Enter Full Name", "John Doe"]}
            />

            <AnimatedInput
              icon={Mail}
              type="email"
              placeholders={[
                "Email Address",
                "example@gmail.com",
                "Enter Your Email",
              ]}
            />

            <AnimatedInput
              icon={Phone}
              type="tel"
              placeholders={[
                "Phone Number",
                "+91 8766910241",
                "Enter Mobile Number",
              ]}
            />

            <AnimatedInput
              icon={MapPin}
              placeholders={["Enter Location", "Pune", "Mumbai"]}
            />

            <AnimatedInput
              icon={BookOpen}
              placeholders={[
                "Enter Course",
                "Full Stack Development",
                "Data Analytics",
              ]}
            />

            <div className="flex items-center border border-orange-300 rounded-full px-5 py-3 bg-white shadow-sm">
              <BookOpen className="text-orange-500 mr-3" />
              <select className="w-full bg-transparent outline-none text-gray-700">
                <option>Select Branch</option>
                <option>Pune</option>
                <option>Mumbai</option>
                <option>Online</option>
              </select>
              <ChevronDown className="text-orange-500 ml-2" />
            </div>

            <button className="w-full bg-orange-500 text-white py-4 rounded-full text-lg font-semibold hover:bg-orange-600 transition">
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

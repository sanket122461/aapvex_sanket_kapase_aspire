"use client";

import { useState } from "react";
import Image from "next/image";

const students = [
  {
    name: "Aarav",
    role: "Data Analyst",
    company: "TCS",
    skills: ["Data Analytics", "SQL", "Python"],
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&h=200",
  },
  {
    name: "Ishita",
    role: "Salesforce Developer",
    company: "Capgemini",
    skills: ["Salesforce", "CRM Management"],
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&h=200",
  },
  {
    name: "Karan",
    role: "SAP FICO Engineer",
    company: "Wipro",
    skills: ["SAP FICO"],
    img: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&h=200",
  },
  {
    name: "Priya",
    role: "SAP Consultant",
    company: "HCL",
    skills: ["SAP", "ERP Solutions"],
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&h=200",
  },
  {
    name: "Rohit",
    role: "Web Developer",
    company: "Infosys",
    skills: ["HTML", "CSS", "JavaScript"],
    img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&h=200",
  },
  {
    name: "Neha",
    role: "HR Executive",
    company: "Accenture",
    skills: ["HRMS", "Recruitment"],
    img: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=200&h=200",
  },
  {
    name: "Siddharth",
    role: "Business Analyst",
    company: "Deloitte",
    skills: ["Excel", "Power BI"],
    img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&h=200",
  },
  {
    name: "Ananya",
    role: "Digital Marketer",
    company: "Cognizant",
    skills: ["SEO", "Google Ads"],
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200",
  },
];

export default function PlacementPage() {
  const [showAll, setShowAll] = useState(false);

  const visibleStudents = showAll ? students : students.slice(0, 4);

  return (
    <main className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* CAREER PLACEMENTS HERO SECTION */}
        {/* CAREER PLACEMENTS CARD */}
        <section className="mb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="bg-white rounded-3xl shadow-lg border p-6 sm:p-8 lg:p-14">

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">

                {/* LEFT CONTENT */}
                <div className="lg:col-span-2">

                  {/* LABEL */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-100 flex items-center justify-center text-lg sm:text-xl">
                      🔍
                    </div>
                    <span className="text-blue-600 font-semibold tracking-wide uppercase text-xs sm:text-sm">
                      Career Placements
                    </span>
                  </div>

                  {/* TITLE */}
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b1444] leading-snug">
                    Students Successfully Placed from AAPVEX Technologies
                  </h2>

                  {/* DESCRIPTION */}
                  <p className="text-gray-600 mt-4 sm:mt-6 max-w-2xl text-sm sm:text-base leading-relaxed">
                    In today's fast-paced IT industry, a degree alone isn't enough to stand out.
                    With increasing competition, mastering real-world tools and technologies is key.
                  </p>

                  <p className="text-gray-600 mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base leading-relaxed">
                    At AAPEX TECHNOLOGIES, we offer practical, hands-on training so you're equipped with
                    industry-relevant skills and confidence to succeed in your tech career.
                  </p>

                  {/* STATS */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-10">
                    {[
                      { value: "200+", label: "Students Trained", icon: "🎓" },
                      { value: "85%", label: "Placement Rate", icon: "📈" },
                      { value: "50+", label: "Hiring Partners", icon: "💼" },
                      { value: "20+", label: "Certifications", icon: "🏅" },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="bg-[#f9fbff] rounded-xl sm:rounded-2xl p-4 sm:p-6 border text-center"
                      >
                        <div className="text-xl sm:text-2xl mb-1 sm:mb-2">
                          {item.icon}
                        </div>
                        <div className="text-lg sm:text-2xl font-bold text-[#0b1444]">
                          {item.value}
                        </div>
                        <div className="text-gray-500 text-xs sm:text-sm mt-1">
                          {item.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="space-y-6 sm:space-y-8">

                  {/* IMAGE CARD */}
                  <div className="bg-[#f9fbff] rounded-2xl sm:rounded-3xl p-4 sm:p-6 border">
                    <Image
                      src="/career-placement.png"
                      alt="Career Placement"
                      width={500}
                      height={400}
                      className="w-full h-auto object-contain"
                      priority
                    />
                  </div>

                  {/* CTA CARD */}
                  <div className="bg-indigo-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                        ❓
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-[#0b1444]">
                        Start Your Tech Career
                      </h3>
                    </div>

                    <p className="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed">
                      Book a free consultation with our career advisors and explore how we can
                      help you achieve your tech goals.
                    </p>

                    <button className="w-full bg-indigo-600 text-white py-3 sm:py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition text-sm sm:text-base">
                      Get Free Career Guidance →
                    </button>
                  </div>

                </div>

              </div>
            </div>
          </div>
        </section>

        <h1 className="text-4xl font-bold text-center text-[#0b1444]">
          Our Successfully Placed Students
        </h1>
        <p className="text-center text-gray-500 mt-4 mb-16">
          Talented individuals who transformed their careers through our programs
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {visibleStudents.map((s, i) => (
            <div key={i} className="bg-[#e9edf4] rounded-2xl p-6 shadow-sm">

              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white">
                  <Image src={s.img} alt={s.name} fill className="object-cover" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0b1444]">
                    {s.name}
                  </h3>
                  <p className="text-blue-600 font-medium text-sm">
                    {s.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-gray-600 text-sm mb-4">
                <span className="text-blue-600">🏢</span>
                {s.company}
              </div>

              <hr className="my-4 border-gray-300" />

              <div className="flex items-center gap-2 mb-3 text-gray-700">
                <span className="text-blue-600 font-bold">&lt;/&gt;</span>
                <span className="font-medium">Skills:</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {s.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-[#6366f1] text-white px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* SHOW MORE / LESS */}
        <div className="text-center mt-14">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 rounded-lg bg-[#0b1444] text-white font-semibold hover:bg-[#0b1444]/90 transition"
          >
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>

      </div>
    </main>
  );
}

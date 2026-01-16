import { useState } from "react";

const syllabus = [
  {
    title: "HR Fundamentals",
    content:
      "Introduction to HR Generalist role, organization structure, employee lifecycle, HR policies and workplace ethics."
  },
  {
    title: "Recruitment Process",
    content:
      "Manpower planning, job posting, resume screening, interview scheduling, offer letters and onboarding."
  },
  {
    title: "Payroll & Statutory",
    content:
      "Salary structure, PF, ESI, TDS, payslip generation, attendance tracking and compliance."
  },
  {
    title: "HR Operations",
    content:
      "Leave management, employee records, HRMS tools, exit formalities and documentation."
  },
  {
    title: "Employee Relations",
    content:
      "Handling grievances, communication skills, conflict management and employee engagement."
  },
  {
    title: "Interview Preparation",
    content:
      "HR interview questions, mock interviews, resume building and placement support."
  }
];

function SyllabusViewer() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

      {/* LEFT CONTENT */}
      <div className="lg:col-span-8 bg-white shadow-xl rounded-xl p-8">
        <h3 className="text-2xl font-bold text-[#0b1444] mb-4">
          {syllabus[active].title}
        </h3>

        <p className="text-gray-700 leading-relaxed">
          {syllabus[active].content}
        </p>

        <div className="flex justify-between mt-10">
          <button
            disabled={active === 0}
            onClick={() => setActive(active - 1)}
            className="px-6 py-3 bg-gray-200 rounded-md disabled:opacity-50"
          >
            ← Previous
          </button>

          <button
            disabled={active === syllabus.length - 1}
            onClick={() => setActive(active + 1)}
            className="px-6 py-3 bg-primary text-white rounded-md disabled:opacity-50"
          >
            Next →
          </button>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="lg:col-span-4 bg-white shadow-xl rounded-xl p-6">
        <h4 className="font-bold text-lg mb-4">Course Topics</h4>

        <ul className="space-y-3">
          {syllabus.map((item, index) => (
            <li
              key={index}
              onClick={() => setActive(index)}
              className={`p-3 rounded-md cursor-pointer border transition
              ${
                active === index
                  ? "bg-primary text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {item.title}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
export default SyllabusViewer;

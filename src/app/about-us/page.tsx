import React from "react";

export default function AboutUsPage() {
  return (
    <main className="pt-32 pb-24 bg-white">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-4xl font-bold text-[#0b1444]">
          About Our Institute
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-gray-600 text-lg">
          We are a career-focused professional training institute dedicated to preparing students, graduates,
          and working professionals for success in today’s competitive job market.
        </p>
      </section>

      {/* Who We Are */}
      <section className="max-w-7xl mx-auto px-6 mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-[#0b1444] mb-4">
            Who We Are
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Our institute was founded with the vision of bridging the gap between academic education and industry
            requirements. We provide practical, hands-on training that equips learners with real-world skills,
            professional confidence, and career-ready expertise.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            With a team of certified trainers and industry professionals, we ensure that every learner gains both
            technical knowledge and practical exposure required to succeed in the workplace.
          </p>
        </div>

        <div className="bg-teal-50 rounded-2xl p-10 shadow-sm">
          <h3 className="text-xl font-semibold text-[#0b1444] mb-4">
            Our Focus Areas
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li>✔ Industry-aligned training programs</li>
            <li>✔ Skill-based learning approach</li>
            <li>✔ Career guidance & mentoring</li>
            <li>✔ Placement and interview preparation</li>
            <li>✔ Continuous learner support</li>
          </ul>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-6 mt-24 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-gray-50 p-8 rounded-xl border">
          <h3 className="text-2xl font-bold text-[#0b1444] mb-3">
            Our Mission
          </h3>
          <p className="text-gray-600">
            To provide high-quality, practical education that empowers learners to achieve professional success,
            enhance their skills, and build meaningful careers in their chosen industries.
          </p>
        </div>

        <div className="bg-gray-50 p-8 rounded-xl border">
          <h3 className="text-2xl font-bold text-[#0b1444] mb-3">
            Our Vision
          </h3>
          <p className="text-gray-600">
            To become a leading skill-development institute recognized for excellence in training, innovation,
            and successful career outcomes for our students.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 mt-24">
        <h2 className="text-3xl font-bold text-[#0b1444] text-center mb-12">
          Why Choose Our Institute
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="border rounded-xl p-6 text-center shadow-sm">
            <h3 className="font-semibold text-lg text-[#0b1444]">
              Expert Faculty
            </h3>
            <p className="mt-2 text-gray-600">
              Learn from experienced trainers and industry professionals who bring real-world insights into every class.
            </p>
          </div>

          <div className="border rounded-xl p-6 text-center shadow-sm">
            <h3 className="font-semibold text-lg text-[#0b1444]">
              Practical Learning
            </h3>
            <p className="mt-2 text-gray-600">
              Hands-on projects, live case studies, and interactive sessions ensure deep understanding and skill development.
            </p>
          </div>

          <div className="border rounded-xl p-6 text-center shadow-sm">
            <h3 className="font-semibold text-lg text-[#0b1444]">
              Career Support
            </h3>
            <p className="mt-2 text-gray-600">
              Resume building, interview preparation, and placement guidance help students confidently enter the workforce.
            </p>
          </div>

        </div>
      </section>

      

    </main>
  );
}

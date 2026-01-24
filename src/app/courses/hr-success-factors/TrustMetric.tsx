"use client";

export default function TrustMetrics() {
  return (
    <section className="mt-12 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">

      {/* Top Row */}
      <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

        <h3 className="text-xl font-semibold text-[#0b1444] flex items-center gap-2">
          <span className="text-teal-500 text-lg">✦</span>
          Trusted by Institutions. Proven with Outcomes.
        </h3>

        <span className="border border-teal-200 text-sm px-4 py-1.5 rounded-full text-teal-600 bg-teal-50">
          Training Partner for Skills Development
        </span>

      </div>

      {/* Logo Bar */}
      <div className="mt-6 border rounded-xl p-6 flex flex-wrap justify-center items-center gap-10 bg-gray-50">
        <span className="text-gray-700 font-semibold">IBS</span>
        <span className="text-gray-700 font-semibold">Indira University</span>
        <span className="text-gray-700 font-semibold">More Institutes</span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">

        {/* Card 1 */}
        <div className="bg-gradient-to-r from-teal-50 to-white border rounded-xl p-5 flex gap-4 items-center">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-100 text-teal-600 text-xl">
            🔒
          </div>
          <div>
            <p className="font-bold text-lg text-[#0b1444]">Since 2024</p>
            <p className="text-sm text-gray-500">Operating in IT and Non IT Courses</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-gradient-to-r from-teal-50 to-white border rounded-xl p-5 flex gap-4 items-center">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-100 text-teal-600 text-xl">
            👥
          </div>
          <div>
            <p className="font-bold text-lg text-[#0b1444]">6700+</p>
            <p className="text-sm text-gray-500">Students trained across programs</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-gradient-to-r from-teal-50 to-white border rounded-xl p-5 flex gap-4 items-center">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-100 text-teal-600 text-xl">
            ⭐
          </div>
          <div>
            <p className="font-bold text-lg text-[#0b1444]">4.8★</p>
            <p className="text-sm text-gray-500">Rated on Google</p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-gradient-to-r from-teal-50 to-white border rounded-xl p-5 flex gap-4 items-center">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-100 text-teal-600 text-xl">
            🛡️
          </div>
          <div>
            <p className="font-bold text-lg text-[#0b1444]">ISO 9001</p>
            <p className="text-sm text-gray-500">Certified quality systems</p>
          </div>
        </div>

      </div>

      {/* Footer Line */}
      <p className="text-sm text-gray-500 text-center mt-6">
        AAPVEX Technologies is a skills training partner for select colleges and institutions, focused on job-ready finance capabilities.
      </p>

    </section>
  );
}

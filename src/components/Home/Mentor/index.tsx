"use client";

import Image from "next/image";

export default function UpskillSection() {
  return (
    <section className="w-full bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-14">
        
        {/* Left Content */}
        <div className="flex-1">
          <p className="text-orange-500 font-semibold mb-3 flex items-center gap-2">
            🚀 Formula For Growth
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-5">
            Who can join {" "}
            <span className="text-orange-500">Apex Technologies</span>
          </h1>

          <p className="text-gray-600 text-lg mb-8 max-w-xl">
            Our program can suit to a fresher who need a clear direction to their career and  also for working professional who wants  growth in their career or to switch their career into IT sector they can join Aapvex Technologies.
            But we expect from Student not to came with expertise but came with willingness to learn the new technology and the right guidance, we will here to support you. 
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-orange-500 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:bg-orange-600 transition">
              BOOK FREE DEMO
            </button>

            <button className="border border-orange-500 text-orange-500 font-semibold px-8 py-3 rounded-lg hover:bg-orange-50 transition flex items-center gap-2">
              ▶ Get Me a Job
            </button>
          </div>
        </div>

        {/* Right Video Preview */}
        <div className="flex-1">
          <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-2xl bg-gray-100 shadow-xl overflow-hidden">
            
            {/* Optional Thumbnail Image */}
            {/* 
            <Image
              src="/video-thumbnail.jpg"
              alt="Video Preview"
              fill
              className="object-cover"
            />
            */}

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white rounded-full p-5 shadow-lg cursor-pointer hover:scale-105 transition">
                <svg
                  className="w-9 h-9 text-red-600 ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

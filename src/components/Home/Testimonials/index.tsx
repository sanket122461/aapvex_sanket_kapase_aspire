"use client";

import Image from "next/image";

export default function AlumniWorksAt() {
  const logos = [
    "images/companies/Accenture.png",
    "images/companies/Automatic Infotech.png",
    "images/companies/BSG.png",
    "images/companies/Cogn.png",
    "images/companies/ebaotech.jpeg",
    "images/companies/IBM.png",
    "images/companies/KPMG.png",
    "images/companies/Medline.png",
    "images/companies/pfizer.png",
    "images/companies/pwc.png",
    "images/companies/Sapours.png",
    "images/companies/Sigitek.png",
    "images/companies/Syneos Health.png",
    "images/companies/TCS.png",
    "images/companies/VSD Technologies.jpeg",
    "images/companies/Wipro.png",
    "images/companies/Yash TECh.png",
    
  ];

  const rows = [
    { width: "90%", start: 0, count: 7, dir: "forward" },
    { width: "75%", start: 7, count: 6, dir: "backward" },
    { width: "60%", start: 13, count: 5, dir: "forward" },
    { width: "50%", start: 18, count: 4, dir: "backward" },
  ];

  return (
    <>
      <section className="w-full py-16 overflow-hidden">

        {/* Heading */}
        <div className="flex justify-center mb-14">
          <h2 className="bg-white px-6 py-3 rounded-xl shadow text-2xl md:text-3xl font-bold">
            Our Alumni <span className="text-orange-500">Works At</span>
          </h2>
        </div>

        {/* Rows */}
        <div className="space-y-12">
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="mx-auto overflow-hidden"
              style={{ width: row.width }}
            >
              <div
                className={`flex gap-6 ${
                  row.dir === "forward"
                    ? "animate-forward"
                    : "animate-backward"
                }`}
              >
                {[...logos.slice(row.start, row.start + row.count),
                  ...logos.slice(row.start, row.start + row.count)
                ].map((logo, index) => (
                  <div
                    key={index}
                    className="min-w-[200px] h-[100px] bg-white rounded-xl shadow-lg border flex items-center justify-center"
                  >
                    <Image
                      src={logo}
                      alt="Company Logo"
                      width={140}
                      height={60}
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Animations */}
      <style jsx global>{`
        @keyframes scrollForward {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes scrollBackward {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        .animate-forward {
          animation: scrollForward 28s linear infinite;
        }

        .animate-backward {
          animation: scrollBackward 28s linear infinite;
        }
      `}</style>
    </>
  );
}

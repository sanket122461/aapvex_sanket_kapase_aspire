"use client";

import { useRef } from "react";
import Image from "next/image";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const reviews = [
  {
    name: "Sanket Kapase",
    date: "15 January 2026",
    text:
      "i am sure ",
    avatar:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200",
  },
  {
    name: "Sanket kapase",
    date: "14 January 2026",
    text:
      "sanket kapse",
    avatar:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200",
  },
  {
    name: "Sanket kapse",
    date: "10 January 2026",
    text:
      "SAnket Kapse",
    avatar:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200",
  },
  {
    name: "sanket kapse",
    date: "9 January 2026",
    text:
      "sanket kapse",
    avatar:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200",
  },
  {
    name: "Sanket Kapase",
    date: "15 January 2026",
    text:
      "i am sure ",
    avatar:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200",
  },
  {
    name: "Sanket kapase",
    date: "14 January 2026",
    text:
      "sanket kapse",
    avatar:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200",
  },
  {
    name: "Sanket kapse",
    date: "10 January 2026",
    text:
      "SAnket Kapse",
    avatar:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200",
  },
  {
    name: "sanket kapse",
    date: "9 January 2026",
    text:
      "sanket kapse",
    avatar:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=200",
  },
  
];

export default function SuccessStories() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!sliderRef.current) return;
    sliderRef.current.scrollBy({
      left: dir === "left" ? -350 : 350,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-20 px-4">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">
          Our Success Lies In Our Learner&apos;s,{" "}
          <span className="text-orange-500">Success</span> Stories
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Explore our student’s experiences and discover how we've helped them
          achieve their goals through excellence and dedication.
        </p>
      </div>

      {/* Slider */}
      <div className="relative max-w-7xl mx-auto">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border p-3 rounded-full shadow-md z-10"
        >
          <FaChevronLeft />
        </button>

        {/* Cards */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth px-12"
          style={{ scrollbarWidth: "none" }}
        >
          {reviews.map((item, i) => (
            <div
              key={i}
              className="min-w-[300px] bg-white rounded-xl p-5 shadow-md"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                {item.avatar.startsWith("http") ? (
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">
                    {item.avatar}
                  </div>
                )}

                <div>
                  <h4 className="font-semibold text-sm">{item.name}</h4>
                  <p className="text-xs text-gray-500">{item.date}</p>
                </div>

                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png"
                  alt="Google"
                  width={18}
                  height={18}
                  className="ml-auto"
                />
              </div>

              {/* Stars */}
              <div className="flex text-yellow-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} size={14} />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-gray-700 line-clamp-4">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border p-3 rounded-full shadow-md z-10"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}

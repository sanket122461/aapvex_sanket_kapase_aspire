"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Blogs() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);

  const blogs = [
    {
      title: "Overview of Natural Language...",
      desc: "In today's digital world, humans interact with machines more than ever before...",
      img: "https://images.unsplash.com/photo-1581092334651-ddf26d9b9b9d",
    },
    {
      title: "Role of Human Resource...",
      desc: "Human Resources can be looked upon as the support system on which an...",
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
    {
      title: "Interesting Ways to Learn English",
      desc: "Learning English usually starts out exciting. But somewhere along the way...",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
    },
     {
      title: "Overview of Natural Language...",
      desc: "In today's digital world, humans interact with machines more than ever before...",
      img: "https://images.unsplash.com/photo-1581092334651-ddf26d9b9b9d",
    },
    {
      title: "Role of Human Resource...",
      desc: "Human Resources can be looked upon as the support system on which an...",
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
    {
      title: "Interesting Ways to Learn English",
      desc: "Learning English usually starts out exciting. But somewhere along the way...",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
    },
  ];

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % blogs.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + blogs.length) % blogs.length);
  };

  return (
    <section className="bg-white py-20 relative overflow-hidden">
      <h2 className="text-center text-4xl font-bold text-black mb-14">
        Read Our <span className="text-orange-500">Latest Blogs</span>
      </h2>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute -left-4 top-1/2 -translate-y-1/2 bg-orange-500 p-3 rounded-full z-10 hover:scale-110 transition"
        >
          <ChevronLeft className="text-white" />
        </button>

        {/* Slider */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {blogs.map((blog, index) => (
              <div
                key={index}
                className="min-w-full md:min-w-[33.33%] px-4"
              >
                <div className="relative rounded-3xl overflow-hidden border-4 border-white group">
                  <Image
                    src={blog.img}
                    alt={blog.title}
                    width={500}
                    height={500}
                    className="h-[420px] w-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-black/60 p-6 flex flex-col justify-end">
                    <h3 className="text-white text-2xl font-bold mb-2">
                      {blog.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4">
                      {blog.desc}
                    </p>

                    <button className="bg-orange-500 text-white px-6 py-2 rounded-full w-fit">
                      View More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute -right-4 top-1/2 -translate-y-1/2 bg-orange-500 p-3 rounded-full z-10 hover:scale-110 transition"
        >
          <ChevronRight className="text-white" />
        </button>
      </div>

      {/* View All Blogs */}
      <div className="flex justify-center mt-14">
        <button
          onClick={() => router.push("/blogs")}
          className="bg-orange-500 text-white px-12 py-3 rounded-full text-lg hover:scale-105 transition"
        >
          View All Blogs
        </button>
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { courseData } from "@/app/api/data";

const Courses = () => {
  const [showAll, setShowAll] = useState(false);

  const sliderSettings = {
    dots: false,
    infinite: false, // 🚫 NO BACKWARD / LOOP
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
    speed: 500,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  const renderStars = (rating: number) =>
    [...Array(5)].map((_, i) => (
      <Icon
        key={i}
        icon={i < Math.round(rating) ? "mdi:star" : "mdi:star-outline"}
        className="text-yellow-400 text-lg"
      />
    ));

  const CourseCard = ({ course }: any) => (
    <Link href={`/courses/${course.slug}`}>
      <div className="cursor-pointer bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 transition">
        <h3 className="text-2xl font-bold mb-2">{course.heading}</h3>
        <p className="text-gray-600 mb-4">{course.name}</p>

        <div className="flex items-center gap-2 mb-4">
          <span className="font-semibold">{course.rating}</span>
          <div className="flex">{renderStars(course.rating)}</div>
        </div>

        <div className="flex justify-between text-sm text-gray-600 mb-4">
          <span>{course.classes} Classes</span>
          <span>{course.students}+ Students</span>
        </div>

        <div className="flex justify-between items-center border-t pt-4">
          <span className="font-medium hidden">₹{course.price}</span>
          <span className="text-primary font-semibold">View Details →</span>
        </div>
      </div>
    </Link>
  );

  return (
    <section id="courses" className="py-20">
      <div className="container mx-auto lg:max-w-screen-xl px-4">

        <div className="flex justify-between items-center mb-16">
          <h2 className="text-4xl font-bold">Popular Courses</h2>
        </div>

        {/* SLIDER (ONLY 3 COURSES) */}
        {!showAll && (
          <Slider {...sliderSettings}>
            {courseData.slice(0, 3).map((course, i) => (
              <div key={i} className="px-4">
                <CourseCard course={course} />
              </div>
            ))}
          </Slider>
        )}

        {/* ALL COURSES GRID */}
        {showAll && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courseData.map((course, i) => (
              <CourseCard key={i} course={course} />
            ))}
          </div>
        )}

        {/* SHOW MORE / LESS */}
        <div className="mt-14 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 rounded-full bg-primary text-white font-semibold shadow-lg hover:scale-105 transition"
          >
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>

      </div>
    </section>
  );
};

export default Courses;

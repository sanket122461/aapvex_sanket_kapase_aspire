"use client";

import { useRef } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "Aarati Bhandari",
    review: "Great learning experience. Trainers explain concepts clearly and practically.",
    avatar: "/images/students/Aarati bhandari - Big data.png",
  },
  {
    name: "Abhishek Sangitrao",
    review: "Best institute for SAP and Data courses. Highly recommended.",
    avatar: "/images/students/Abhishekh sangitrao - abap.png",
  },
  {
    name: "Amit Agarwal",
    review: "Support team is very helpful and placement assistance is excellent.",
    avatar: "/images/students/amit agrawal 1.png",
  },
  {
    name: "Amruta Kamble",
    review: "I improved my technical skills and confidence after this course.",
    avatar: "/images/students/amruta kamble  - 1.jpg",
  },
  {
    name: "Amruta Mahajan",
    review: "The practical approach to teaching helped me grasp complex topics easily.",
    avatar: "/images/students/amruta mahajan - abap -.png",
  },
  {
    name: "Apurva Bhandari",
    review: "The course content is up-to-date and relevant to industry needs.",
    avatar: "/images/students/apurva bhandari - sap mm.png",
  },
  {
    name: "Ashutosh Jadhav",
    review: "Excellent faculty and hands-on training. I landed a job quickly after course completion.",
    avatar: "/images/students/ashutosh jadhav - testing.png",
  },
  {
    name: "Bhagyashree Tahrgade",
    review: "The learning environment is very supportive and motivating.",
    avatar: "/images/students/bhagyashri tahrgade - Hadoop.png",
  },
  {
    name: "Bhauesh Vani",
    review: "The best place to learn SAP with real-world projects and experienced trainers.",
    avatar: "/images/students/Bhauesh vani- fi.png",
  },
  {
    name: "Chinmay Acharya",
    review: "The course exceeded my expectations. I gained valuable skills that helped me advance my career.",
    avatar: "/images/students/Chinmay Acharya - ABAP.png",
  },
  {
    name: "Chirag Solanki",
    review: "Highly recommend this institute for anyone looking to build a career in SAP or Data Science.",
    avatar: "/images/students/Chirag solanki-ABAP.png",
  },
  {
    name: "Dipak Ahire",
    review: "The trainers are knowledgeable and always ready to help. Great experience overall.",
    avatar: "/images/students/Dipak Ahire - ABAP.png",
  },
  {
    name: "Gauri Bandewar",
    review: "The practical sessions and real-life case studies made learning enjoyable and effective.",
    avatar: "images/students/Gaari Bandewar - ABAP.png",
  },
  {
    name: "Geetanjali Pukale",
    review: "I am grateful for the skills and confidence I gained here. It truly transformed my career.",
    avatar: "/images/students/Geetanjali pukale - ABAP.png",
  },
  {
    name: "Kiran Ahire",
    review: "The institute provides excellent placement support and career guidance.",
    avatar: "/images/students/Kiran ahire-pp.png",
  },
   {
    name: "Mayur Band",
    review: "The curriculum is well-structured and the trainers are very experienced.",
    avatar: "/images/students/mayur band - abap.png",
  },
  {
    name: "Namrata Shindalkar",
    review: "The best investment I made for my career. The skills I learned here are in high demand.",
    avatar: "/images/students/Namrata shindalkar - mm.png",
  },
  {
    name: "Pradhnya deogade",
    review: "The hands-on training and real-world projects helped me build a strong foundation.",
    avatar: "/images/students/Pradhnya Deogade- ABAP.png",
  },
  {
    name: "Rushikesh  Alapure",
    review: "The trainers are very supportive and the learning environment is excellent.",
    avatar: "/images/students/Rushikesh Alapure - sap basic.png",
  },
  {
    name: "Sumit Shukla",
    review: "The institute exceeded my expectations. I gained practical skills that helped me secure a great job.",
    avatar: "images/students/sumit shukla- pp.png",
  },
  {
    name: "Tejas Patil",
    review: "The comprehensive course content and expert trainers made all the difference in my learning journey.",
    avatar: "/images/students/Tejas patil - ABAP -Praxes info solutions - sap b1 -done.png",
  },
  {
    name: "Yogesh Mahajan",
    review: "The best place to kickstart your career in SAP. The training and support are top-notch.",
    avatar: "/images/students/Yogesh mahajan - ABAP.png",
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
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">
          Our Success Lies In Our Learner&apos;s{" "}
          <span className="text-orange-500">Success</span> Stories
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Explore our student’s experiences and discover how we've helped them
          achieve their goals through excellence and dedication.
        </p>
      </div>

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
              {/* Left Corner Image */}
              {/* Left Corner Image + Name */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 relative flex-shrink-0">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    className="rounded-full object-cover"
                  />
                </div>

                <h4 className="font-semibold text-sm leading-tight">
                  {item.name}
                </h4>
              </div>


              {/* Stars */}
              <div className="flex text-yellow-400 mb-3">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} size={14} />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-sm text-gray-700 leading-relaxed">
                {item.review}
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

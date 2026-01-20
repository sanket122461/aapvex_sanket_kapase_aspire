"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";



const testimonials = [
    {
        name: "Aarav Mehta",
        role: "Data Analyst",
        company: "TCS",
        message:
            "AAPVEX Technologies helped me gain real-world skills and confidence. The placement guidance was practical and honest.",
        img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&h=200",
    },
    {
        name: "Ishita Sharma",
        role: "Salesforce Developer",
        company: "Capgemini",
        message:
            "The training structure was clear and job-focused. Mock interviews helped me crack my first role.",
        img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&h=200",
    },
    {
        name: "Karan Verma",
        role: "SAP FICO Engineer",
        company: "Wipro",
        message:
            "AAPVEX focuses on skills, not shortcuts. I felt confident during interviews.",
        img: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&h=200",
    },
];

const galleryImages = [
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    "https://images.unsplash.com/photo-1551434678-e076c223a692",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
];

/* ---------------- PAGE ---------------- */

export default function TestimonialsPage() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length);
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    const t = testimonials[index];

    return (
        <main className="bg-gray-50">

            {/* HERO */}
            <section className="bg-[#0b1444] py-32 pb-20 pt-44 text-white text-center">
                <div className="max-w-6xl mx-auto px-6">
                    <h1 className="text-4xl md:text-5xl font-bold">
                        What Our Learners Say
                    </h1>
                    <p className="mt-4 text-gray-200">
                        Real stories from learners who transformed their careers with AAPVEX Technologies
                    </p>
                </div>
            </section>

            {/* AUTO TESTIMONIAL */}
            <section className="max-w-5xl mx-auto px-6 py-24">
                <h2 className="text-3xl font-bold text-center text-[#0b1444] mb-14">
                    Learner Testimonials
                </h2>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        className="bg-white rounded-2xl p-10 shadow-lg text-center"
                    >
                        <div className="flex flex-col items-center gap-4 mb-6">
                            <div className="relative w-20 h-20 rounded-full overflow-hidden">
                                <Image src={t.img} alt={t.name} fill className="object-cover" />
                            </div>
                            <h3 className="font-semibold text-lg text-[#0b1444]">
                                {t.name}
                            </h3>
                            <p className="text-sm text-blue-600">
                                {t.role} @ {t.company}
                            </p>
                        </div>

                        <p className="text-gray-600 text-base leading-relaxed max-w-2xl mx-auto">
                            “{t.message}”
                        </p>
                    </motion.div>
                </AnimatePresence>
            </section>

            {/* VIDEO TESTIMONIALS */}
            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center text-[#0b1444] mb-12">
                        Video Testimonials
                    </h2>

                    {/* VIDEO SLIDER */}
                    <VideoSlider />
                </div>
            </section>

            <section className="bg-gray-50 py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center text-[#0b1444] mb-12">
                        Learning Moments Gallery
                    </h2>

                    <Gallery />
                </div>
            </section>



            {/* CTA */}
            <section className="bg-[#0b1444] py-20">
                <div className="max-w-6xl mx-auto px-6 text-center text-white">
                    <h2 className="text-3xl font-bold mb-4">
                        Ready to Share Your Success Story?
                    </h2>
                    <p className="text-gray-200 mb-8">
                        Join AAPVEX Technologies and take the next step in your career journey.
                    </p>
                    <button className="bg-white text-[#0b1444] px-10 py-4 rounded-lg font-semibold hover:bg-gray-200 transition">
                        Start Your Journey
                    </button>
                </div>
            </section>


        </main>
    );
}
const videos = [
    "https://www.youtube.com/embed/dQw4w9WgXcQ",
    "https://www.youtube.com/embed/9bZkp7q19f0",
    "https://www.youtube.com/embed/l482T0yNkeo",
    "https://www.youtube.com/embed/3tmd-ClpJxA",
    "https://www.youtube.com/embed/e-ORhEE9VVg",
    "https://www.youtube.com/embed/fJ9rUzIMcZQ",
];

function VideoSlider() {
    const [index, setIndex] = useState(0);
    const [visibleCount, setVisibleCount] = useState(3);

    // Update visibleCount based on window width
    useEffect(() => {
        const updateCount = () => {
            setVisibleCount(window.innerWidth < 768 ? 1 : 3); // 1 for mobile, 3 for md+
        };
        updateCount();
        window.addEventListener("resize", updateCount);
        return () => window.removeEventListener("resize", updateCount);
    }, []);

    // Auto change every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) =>
                prev + visibleCount < videos.length ? prev + visibleCount : 0
            );
        }, 5000);
        return () => clearInterval(interval);
    }, [visibleCount]);

    const visibleVideos = videos.slice(index, index + visibleCount);

    const handleNext = () => {
        setIndex((prev) =>
            prev + visibleCount < videos.length ? prev + visibleCount : prev
        );
    };

    const handlePrev = () => {
        setIndex((prev) => (prev - visibleCount >= 0 ? prev - visibleCount : prev));
    };

    return (
        <div className="relative">
            {/* VIDEOS WITH FADE ANIMATION */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className={`grid grid-cols-1 md:grid-cols-3 gap-8`}
                >
                    {visibleVideos.map((video, i) => (
                        <div
                            key={i}
                            className="rounded-2xl overflow-hidden shadow-lg aspect-video bg-black"
                        >
                            <iframe
                                className="w-full h-full"
                                src={video}
                                title="Student Testimonial"
                                allowFullScreen
                            ></iframe>
                        </div>
                    ))}
                </motion.div>
            </AnimatePresence>

            {/* CONTROLS */}
            <div className="flex justify-center gap-6 mt-10">
                <button
                    onClick={handlePrev}
                    disabled={index === 0}
                    className="px-6 py-3 rounded-lg bg-[#0b1444] text-white font-medium disabled:opacity-40"
                >
                    ← Previous
                </button>

                <button
                    onClick={handleNext}
                    disabled={index + visibleCount >= videos.length}
                    className="px-6 py-3 rounded-lg bg-[#0b1444] text-white font-medium disabled:opacity-40"
                >
                    Next →
                </button>
            </div>
        </div>
    );
}
function Gallery() {
  const [visibleCount, setVisibleCount] = useState(10); // initially show 6 images
  const [expanded, setExpanded] = useState(false);

  const toggleGallery = () => {
    if (expanded) {
      setVisibleCount(10); // show less
    } else {
      setVisibleCount(galleryImages.length); // show all
    }
    setExpanded(!expanded);
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {galleryImages.slice(0, visibleCount).map((img, i) => (
          <div
            key={i}
            className="relative w-full h-48 sm:h-56 md:h-40 rounded-xl overflow-hidden shadow-lg"
          >
            <Image
              src={`${img}?auto=format&fit=crop&w=400&h=400`}
              alt="Gallery"
              fill
              className="object-cover transition-transform duration-500 hover:scale-110"
            />
          </div>
        ))}
      </div>

      {galleryImages.length > 6 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={toggleGallery}
            className="px-6 py-3 bg-[#0b1444] text-white rounded-lg hover:bg-[#142070] transition"
          >
            {expanded ? "Show Less" : "Show More"}
          </button>
        </div>
      )}
    </>
  );
}



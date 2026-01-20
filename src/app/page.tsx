
import React from "react";
import Hero from "@/components/Home/Hero";
import Companies from "@/components/Home/Companies";
import Courses from "@/components/Home/Courses";
import Mentor from "@/components/Home/Mentor";
import Testimonial from "@/components/Home/Testimonials";
import Newsletter from "@/components/Home/Newsletter";
import BLogs from "@/components/Home/blogs";
import RequestCallbackWhite from "@/components/Home/RequestCallBack";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "AAPVEX",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Companies />
      <Courses />
      <Mentor />
      <Testimonial />
      <Newsletter />
      <BLogs />
      <RequestCallbackWhite />
    </main>
  );
}
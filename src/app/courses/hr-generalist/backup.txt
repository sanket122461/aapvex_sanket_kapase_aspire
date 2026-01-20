"use client";

import * as Accordion from "@radix-ui/react-accordion";
import SyllabusViewer from "./SyllabusViewer";
import CareerJourney from "./CareerJourney";
import FAQSection from "./FAQSection";
import TrustMetrics from "./TrustMetric";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useState } from "react";
const MySwal = withReactContent(Swal);

export const openCTAForm = (type: string) => {
    MySwal.fire({
        title: type,
        html: `
      <input id="name" class="swal2-input" placeholder="Full Name">
      <input id="email" class="swal2-input" placeholder="Email">
      <input id="mobile" class="swal2-input" placeholder="Mobile">
      <select id="profile" class="swal2-input">
        <option value="">Select Profile</option>
        <option value="Fresher">Fresher</option>
        <option value="Working Professional">Working Professional</option>
        <option value="Career Switcher">Career Switcher</option>
      </select>
    `,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: "Submit",
        cancelButtonText: "Cancel",
        preConfirm: async () => {
            const name = (document.getElementById("name") as HTMLInputElement).value;
            const email = (document.getElementById("email") as HTMLInputElement).value;
            const mobile = (document.getElementById("mobile") as HTMLInputElement).value;
            const profile = (document.getElementById("profile") as HTMLSelectElement).value;

            if (!name || !email || !mobile || !profile) {
                MySwal.showValidationMessage("All fields are required");
                return;
            }

            try {
                const res = await fetch("/api/cta-enquiry", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, mobile, profile }),
                });

                const result = await res.json();
                if (!res.ok) throw new Error(result.error || "Submission failed");
                return result;
            } catch (err: any) {
                MySwal.showValidationMessage(err.message);
            }
        },
    }).then((result) => {
        if (result.isConfirmed) {
            MySwal.fire("Success", "Your enquiry has been submitted!", "success");
        }
    });
};


export default function HRGeneralistCourse() {
    return (
        <section className="pt-32 pb-20 max-w-7xl mx-auto px-6">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                {/* LEFT SIDE – COURSE CONTENT (8 columns) */}
                <div className="lg:col-span-8">
                    <h1 className="text-4xl font-bold text-primary mb-3">
                        Become a Job-Ready HR Generalist for Today’s Organizations
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Practical HR training designed for real workplace requirements in India and beyond.
                    </p>

                    <div className="bg-white shadow rounded-xl p-6 mb-6">
                        <h2 className="text-xl font-semibold mb-4">Key Benefits</h2>

                        <ul className="list-disc pl-6 space-y-2">
                            <li>Learn end-to-end HR responsibilities used in real companies</li>
                            <li>Suitable for freshers, professionals, and career switchers</li>
                            <li>Industry-aligned training with interview-focused preparation</li>
                        </ul>

                        <div className="mt-6 flex gap-4 flex-wrap">
                            <button
                                className="bg-primary text-white px-6 py-3 rounded-lg"
                                onClick={() => openCTAForm("Enquire Now")}
                            >
                                Enquire Now
                            </button>

                            <button
                                className="border border-primary text-primary px-6 py-3 rounded-lg"
                                onClick={() => openCTAForm("Book a Free Demo")}
                            >
                                Book a Free Demo
                            </button>

                            <button
                                className="bg-gray-900 text-white px-6 py-3 rounded-lg"
                                onClick={() => openCTAForm("Request a Callback")}
                            >
                                Request a Callback
                            </button>

                        </div>
                    </div>
                </div>


                {/* RIGHT SIDE – SMALL FORM (4 columns) */}
                <div className="lg:col-span-4">
                    <div className="bg-white shadow-xl rounded-xl p-6 sticky top-28">
                        <h3 className="text-xl font-bold mb-4 text-primary">
                            Enquire Now
                        </h3>

                        <form
                            className="space-y-3"
                            onSubmit={async (e) => {
                                e.preventDefault();
                                const form = e.currentTarget;
                                const data = {
                                    name: (form.elements[0] as HTMLInputElement).value,
                                    email: (form.elements[1] as HTMLInputElement).value,
                                    mobile: (form.elements[2] as HTMLInputElement).value,
                                    profile: (form.elements[3] as HTMLSelectElement).value,
                                };

                                try {
                                    const res = await fetch("/api/enquiries", {
                                        method: "POST",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify(data),
                                    });

                                    const result = await res.json();

                                    if (res.ok) {
                                        await MySwal.fire({
                                            title: "Success",
                                            text: result.message,
                                            icon: "success",
                                            confirmButtonText: "OK",
                                        });
                                        form.reset();
                                    } else {
                                        await MySwal.fire({
                                            title: "Error",
                                            text: result.error,
                                            icon: "error",
                                            confirmButtonText: "OK",
                                        });
                                    }
                                } catch (error) {
                                    console.error(error);
                                    await MySwal.fire({
                                        title: "Error",
                                        text: "Something went wrong!",
                                        icon: "error",
                                        confirmButtonText: "OK",
                                    });
                                }
                            }}
                        >
                            <input
                                type="text"
                                placeholder="Full Name"
                                className="w-full border p-2 rounded-md"
                            />

                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full border p-2 rounded-md"
                            />

                            <input
                                type="tel"
                                placeholder="Mobile"
                                className="w-full border p-2 rounded-md"
                            />

                            <select className="w-full border p-2 rounded-md">
                                <option>Select Profile</option>
                                <option>Fresher</option>
                                <option>Working Professional</option>
                                <option>Career Switcher</option>
                            </select>

                            <button className="w-full bg-primary text-white py-2 rounded-md font-semibold">
                                Submit
                            </button>
                        </form>

                        <p className="text-xs text-gray-500 mt-3">
                            We respect your privacy.
                        </p>
                    </div>
                </div>

            </div>
            {/* Trust Metrics */}
            <TrustMetrics />


            {/* Accordion SEO Content */}
            <Accordion.Root type="single" collapsible className="space-y-5 mt-16">
                <h2 className="text-3xl font-bold text-center text-[#0b1444] mb-12">
                    Course Objectives
                </h2>
                <ExpandableText
                    text={`AAPVEX Technologies is Pune's only professional training institute for HR Generalists, committed to empowering careers through industry-relevant knowledge. With in-depth experience in corporate practices and evolving business needs, AAPVEX supports individuals seeking clarity, confidence, and competence in their professional journey.
                    Our approach emphasizes practical understanding, industry relevance, career guidance, and local applicability.
                    When someone approaches AAPVEX Technologies to inquire about a career in the HR field or to learn more about the HR Generalist Course, we usually begin by dispelling a common misconception. HR work isn't about sitting with files all day or simply memorizing policies; in real offices, HR is about interacting with people, patiently following up, coordinating teams, handling small problems before they escalate, and keeping everything running smoothly. The HR Generalist training in Pune at AAPVEX Technologies is designed to reflect this reality. 
                    Our HR Generalist program in Pune provides insights into how HR departments actually function in Indian companies. It guides you on what happens on a typical workday, what tasks are expected of HR teams, and what managers expect from HR.
                    You won't find heavy theory or complex jargon in AAPVEX Technologies' HR Generalist Course. The aim is to give you a clear picture so you don't feel overwhelmed when you step into an HR role.
                    If you are seriously considering starting or advancing your career in the HR field, this course will help you understand exactly what the job entails. `}
                />

                {accordionItem(
                    "1",
                    "What HR Generalist Work Looks Like in Reality",
                    "An HR generalist typically handles multiple tasks simultaneously. Some days involve coordinating with employees. Other days involve assisting with paperwork, follow-ups, or ensuring compliance with basic regulations. You often act as a link between employees, managers, and company policies.Our HR Generalist training in Pune explains how HR functions in various office settings, including IT companies, factories, service organizations, startups, and corporate setups. Instead of memorizing definitions, AAPVEX Technologies will teach you how daily HR tasks are handled and why they are important."
                )}

                {accordionItem(
                    "2",
                    "Why do many people choose AAPVEX Technologies' HR Generalist Course as a career path?",
                    "Every organization needs someone to properly manage its people processes. The size of the organization doesn't matter. The industry sector doesn't matter. What matters is that everything runs smoothly.The role of an HR Generalist attracts many people because the skills involved are applicable across various industries. Beginners get a proper start instead of working haphazardly. Working professionals and career changers get a structured way to enter the HR field without any confusion. A good understanding of the job provides a sense of stability, not just the allure of fancy job titles."
                )}

                {accordionItem(
                    "3",
                    "What you will learn in this program:",
                    "As the HR Generalist training at AAPVEX Technologies, located in the Wakad area of Pune, progresses, you will become familiar with common HR responsibilities.This includes coordinating with employees, handling internal communication, understanding the employee journey within the company, and quietly supporting HR processes behind the scenes.Our HR Generalist Training focuses on handling situations professionally and understanding how HR supports the functioning of the business.Less emphasis is placed on tools and more on clarity, accountability, and confidence. These are the things that truly help you survive and thrive in the HR field, regardless of whether the company is small or large."
                )}

                {accordionItem(
                    "4",
                    "Who is AAPVEX Technologies' HR Generalist Program suitable for?",
                    "The HR Generalist course in Pune at AAPVEX Technologies is best for Graduates in HR, Business Administration, Management, Psychology, Commerce, or Arts, etc.HR Professionals such as HR Executives, HR Officers, HR Coordinators, or HR Generalists can learn HR Generalist in Pune.Non-HR Background Professionals, such as those in Admin, Operations, Finance, or Customer Service, Team leads or supervisors.Entrepreneurs & Business Owners who handle recruitment, payroll, compliance, and employee issues should learn the HR Generalist Course.Career Switchers from IT, BPO, Sales, Teaching, or other fields into HR.People from any educational background who are genuinely interested in people-related roles can join this course.Many fresh graduates join this course to gain clarity before stepping into the HR field. Professionals already working in HR support, admin, or operations use this course to strengthen their foundation.I have also met many career changers who choose the HR field because they enjoy coordination and communication.With proper guidance, most of them manage this transition well. Our HR Generalist course is designed to help learners at different stages without unnecessary pressure."
                )}

                {accordionItem(
                    "5",
                    "Do You Need Any Prior HR Experience?",
                    "You don’t need previous HR experience to start HR Generalist course at AAPVEX Technologies Pune. Coming from an HR background is not compulsory. Basic communication skills, interest in working with people, and willingness to learn are enough.The learning starts from the basics and moves at a steady pace. Even if you have a career gap or come from a non-technical background, you can follow along comfortably. The idea is simple — build confidence step by step."
                )}

                {accordionItem(
                    "6",
                    "How is AAPVEX Technologies' HR Generalist training conducted?",
                    "Some learners prefer classroom sessions, where they can interact directly and ask questions freely. Others, due to work responsibilities or location, opt for online, instructor-led sessions. Weekend and fast-track sessions are also available for those with busy schedules.Whichever path you choose, AAPVEX Technologies' HR Generalist training in Pune remains practical and focused on real-world human resources (HR) work."
                )}

                {accordionItem(
                    "7",
                    "Roles Learners Commonly Move Into",
                    "After completing the AAPVEX Technologies' HR Generalist training, learners usually aim for roles like HR Generalist, HR Executive, HR Operations Executive, HR Coordinator, Talent Acquisition Executive, People Operations Associate, or HR Administrator. The exact role depends on your background and how you apply what you learn on the job."
                )}

                {accordionItem(
                    "8",
                    "Why Learners Choose to Train with Us",
                    "We don’t sell big dreams or shortcuts. The training reflects how HR teams actually work in Indian companies. Guidance is straightforward, expectations are kept clear, and interview preparation is based on real questions candidates usually face.The focus stays on one thing — helping you understand your responsibilities properly so you can walk into work with confidence instead of confusion."
                )}

            </Accordion.Root>

            {/* Upcoming Batches */}
            <div className="mt-20">
                <h2 className="text-3xl font-bold text-center text-[#0b1444] mb-12">
                    HR Generalist Training Upcoming Batches
                </h2>

                <div className="flex flex-col lg:flex-row justify-center gap-8">

                    {/* Weekday Card */}
                    <div className="bg-white shadow-xl rounded-xl p-8 w-full lg:w-[420px]">
                        <p className="text-red-500 font-semibold mb-4">Weekday</p>

                        <div className="flex items-center justify-center gap-2 text-xl font-bold text-[#0b1444] mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            19 Nov 2024*
                        </div>

                        <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md w-full hover:bg-blue-600 hover:text-white transition" onClick={() => openCTAForm("Enquire Now")}>
                            Enquire Now
                        </button>
                    </div>

                    {/* Weekend Card */}
                    <div className="bg-white shadow-xl rounded-xl p-8 w-full lg:w-[420px]">
                        <p className="text-red-500 font-semibold mb-4">Weekend</p>

                        <div className="flex items-center justify-center gap-2 text-xl font-bold text-[#0b1444] mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            23 Nov 2024*
                        </div>

                        <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md w-full hover:bg-blue-600 hover:text-white transition" onClick={() => openCTAForm("Enquire Now")}>
                            Enquire Now
                        </button>
                    </div>
                    {/* Weekend Card */}
                    <div className="bg-white shadow-xl rounded-xl p-8 w-full lg:w-[420px]">
                        <p className="text-red-500 font-semibold mb-4">Weekend</p>

                        <div className="flex items-center justify-center gap-2 text-xl font-bold text-[#0b1444] mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            26 Nov 2024*
                        </div>

                        <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md w-full hover:bg-blue-600 hover:text-white transition" onClick={() => openCTAForm("Enquire Now")}>
                            Enquire Now
                        </button>
                    </div>

                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-16">
                    <h3 className="text-2xl font-bold text-[#0b1444] mb-2">
                        Timings Doesn't Suit You?
                    </h3>
                    <p className="text-gray-600 mb-6">
                        We can set up a batch at your convenient time.
                    </p>
                    <button className="bg-[#0b1444] text-white px-10 py-4 rounded-lg shadow-lg hover:bg-black transition" onClick={() => openCTAForm("Talk to Advisor")}>
                        Talk to Advisor
                    </button>
                </div>
            </div>
            {/* Interactive Syllabus Section */}
            <div className="mt-24">
                <h2 className="text-3xl font-bold text-center text-[#0b1444] mb-12">
                    HR Generalist Course Syllabus
                </h2>

                <SyllabusViewer />
            </div>
            {/* Career Journey Section */}
            <div className="mt-10">
                <CareerJourney />
            </div>
            {/* FAQ Section */}
            <div className="mt-10">
                <FAQSection />
            </div>



        </section>
    );
}

/* Reusable accordion item */
function accordionItem(value: string, title: string, content: string) {
    return (
        <Accordion.Item
            value={value}
            className="bg-white rounded-xl shadow overflow-hidden"
        >
            <Accordion.Header>
                <Accordion.Trigger className="w-full text-left px-6 py-4 font-semibold text-lg flex justify-between">
                    {title}
                    <span>+</span>
                </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="px-6 py-4 text-gray-600">
                {content}
            </Accordion.Content>
        </Accordion.Item>
    );
}
// expandible text
interface ExpandableTextProps {
    text: string;
}

function ExpandableText({ text }: ExpandableTextProps) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="max-w-7xl mx-auto text-gray-700 leading-relaxed">
            <p
                className={`transition-all duration-300 overflow-hidden  ${expanded ? "max-h-[2000px]" : "max-h-[4.5em]"
                    }`}
            >
                {text}
            </p>

            <button
                onClick={() => setExpanded(!expanded)}
                className="mt-2 text-blue-600 font-medium hover:underline"
            >
                {expanded ? "See less" : "See more"}
            </button>
        </div>
    );
}




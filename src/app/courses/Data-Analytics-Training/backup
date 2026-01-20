"use client";

import * as Accordion from "@radix-ui/react-accordion";
import TrustMetrics from "./TrustMetric";
import SyllabusViewer from "./SyllabusViewer";
import CareerJourney from "./CareerJourney";
import FAQSection from "./FAQSection";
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


export default function DataAnalytics() {
    return (
        <section className="pt-32 pb-20 max-w-7xl mx-auto px-6">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                {/* LEFT SIDE – COURSE CONTENT (8 columns) */}
                <div className="lg:col-span-8">
                    <h1 className="text-4xl font-bold text-primary mb-3">
                        Data Analytics Training in Pune Become Job-Ready Data Analytics Roles
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Practical data analytics training designed to match real industry expectations.
                        <br />
                        <b>Who is this for : </b>
                        Freshers, working professionals, and career switchers aiming for data-driven roles.
                    </p>

                    <div className="bg-white shadow rounded-xl p-6 mb-6">
                        <h2 className="text-xl font-semibold mb-4">Key Benefits</h2>

                        <ul className="list-disc pl-6 space-y-2">
                            <li>Learn how businesses use data to make decisions</li>
                            <li>Industry-aligned training focused on practical thinking</li>
                            <li>Interview-oriented preparation for analytics roles</li>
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
                <h2 className="text-3xl font-bold text-center text-[#0b1444] mb-6">
                    AAPVEX Technologies Data Analytics Course
                </h2>

                
                <ExpandableText
                    text={`We will understand Data Analytics in detail. Data analytics is not just about learning software or getting a certificate. I’ve seen many students do that and still struggle. What actually matters is whether you understand how data is used inside a company, day after day, to take decisions.

                    Today, almost every sector — finance, healthcare, retail, telecom, service companies — works with data in some form. This program is meant for people who want to understand that reality properly and prepare themselves for roles that actually exist in offices, not just on job portals.

                    My approach here is simple. I want you to know what you’re getting into, what skills you really need, and whether this path makes sense for you.

                    AAPVEX Technologies is the only Pune-based Data Analytics training institute that is always dedicated to creating future-ready professionals in data analytics and related fields.

                    AAPVEX Technologies offers Data Analytics Training in Pune to students and working professionals in major locations across Pune, including Hinjewadi, Wakad, Baner, Balewadi, Kharadi, Hadapsar, Magarpatta, Viman Nagar, Aundh, Kothrud, Shivaji Nagar, and Deccan.

                    AAPVEX Technologies' Data Analytics course in Pune is designed for aspiring professionals and career changers, including recent graduates, working professionals, career switchers, and individuals from non-IT backgrounds.

                    The learning environment here is crafted to provide clarity, regardless of prior experience, and to ensure you develop with greater confidence and progressive growth.`}
                />
                


                {accordionItem(
                    "1",
                    "What is Data Analytics?",
                    "Data analytics is about making sense of information. Companies collect a lot of data, but data by itself is useless. Someone has to look at it, find patterns, notice problems, and point out opportunities.At AAPVEX Technologies Data Analytics program, we don’t stay stuck in definitions. You’ll see how analytics is used to improve performance, reduce waste, understand customers better, and support everyday business decisions. That’s how it works in real offices."
                )}

                {accordionItem(
                    "2",
                    "Who Should Join This Program?",
                    "This course works well for fresh graduates who are confused about their first step and want a role with learning and growth. It also suits working professionals who feel stuck, bored, or limited in their current role and want to move into something more analytical.I’ve also guided many people who were working hard but not growing, and data analytics gave them a clearer direction.You don’t need to come from a technical background. I’ve seen commerce, arts, science, and even diploma students do well here. What matters more is whether you are curious, willing to think logically, and open to learning step by step.Working professionals, Career switchers, IT professionals, Business analysts, consultants, managers, Business professionals, Finance, marketing, HR, operations, and sales professionals can learn AAPVEX Technologies Data Analyst course in Pune.If you have recently graduated or are a working professional considering a career change into data analytics, and are looking for a good industry-relevant data analytics training institute in Pune, then contact our data analytics career advisors at AAPVEX Technologies or visit our data analytics learning center located in Wakad, Pune, to get the right information about the data analyst career path and the necessary training."
                )}

                {accordionItem(
                    "3",
                    "What You’ll Gain from AAPVEX Technologies Data Analyst Training",
                    "You’ll start understanding how businesses look at numbers before taking decisions. Slowly, you’ll develop a habit of asking the right questions instead of just accepting data at face value. We focus more on practical thinking than heavy theory or fancy tools.Along the way, you’ll also prepare for interviews in a realistic way — how to explain your thinking, how to talk about insights, and how to communicate clearly with managers or team members. The aim is confidence, not memorised answers.I don’t believe in overloading students with jargon. Clarity and common sense matter far more in real work."
                )}

                {accordionItem(
                    "4",
                    "Why Data Analytics is a Smart Career Choice",
                    "Most companies today don’t take decisions blindly. They want numbers, reports, and logic behind actions. Because of this, people who can understand and explain data are needed in many departments, not only IT.Analytics roles can grow in different directions over time. Some move deeper into data, some move closer to business teams, and some step into leadership roles. Good analysts are valued because they help teams think clearly, not because they know a tool by heart."
                )}

                {accordionItem(
                    "5",
                    "Skills You Will Develop",
                    "As the course progresses, you’ll notice a change in how you think. You’ll start breaking problems into parts, looking for patterns, and connecting data with business meaning. You’ll learn how to read trends, question numbers, and support decisions with logic.These abilities are useful across industries. You’re not locking yourself into one sector or job title. The thinking stays with you."
                )}

                {accordionItem(
                    "6",
                    "Eligibility & Background",
                    "Students from any stream can join AAPVEX Technologies Data Analytics Course in Pune. Freshers usually need more guidance, and that is built into the learning process. Professionals from IT, finance, operations, sales, or support roles often find this useful when they want to move into analytical or reporting work.Career gaps or non-technical backgrounds are not a problem. What matters is your commitment and consistency."
                )}

                {accordionItem(
                    "7",
                    "Training Delivery Options",
                    "If you prefer classroom Data Analytics Course in Pune and face-to-face interaction, that option is available. For working professionals, online instructor-led sessions work better. There are also weekend and fast-track batches for those managing work or other responsibilities.No matter the format, the learning remains practical and grounded in real situations."
                )}

                {accordionItem(
                    "8",
                    "Career Roles after Completing AAPVEX Technologies Data Analyst Course in Pune",
                    "Based on your experience and interests, there are many entry-level and growth-oriented career opportunities available for you in the Data Analytics field in Pune city.Many learners move into roles like Data Analyst, Business Analyst, Reporting Analyst, MIS Analyst, Analytics Executive, Data Operations Analyst, or Junior Data Consultant. The exact role depends on your background, effort, and how you apply what you learn."
                )}
                {accordionItem(
                    "9",
                    "Why is AAPVEX Technologies the best for a Data Analytics Course in Pune?",
                    "I don’t believe in selling dreams. I’ve seen too many students disappointed by tall promises. What we focus on here is building skills that match what companies actually expect.The AAPVEX Technologies Data Analyst training in Pune is shaped by real work scenarios, common interview questions, and practical challenges professionals face. The aim is to help you become someone who can understand data, ask sensible questions, and support decisions with confidence — without shortcuts or false claims.Choosing the right institution for data analytics in Pune is not just about learning tools, but also about gaining industry perspective, analytical thinking, and clarity on long-term career goals, along with experienced trainers, quality training, practice labs, an affordable fee structure, and proper placement assistance. At AAPVEX Technologies Pune, data analytics education is based on real-world business problems, industry relevance, and the success of professionals, making it a reliable option for analytics aspirants in Pune.AAPVEX Technologies in Pune focuses not only on theoretical education but also on how data analytics is actually used in companies. This helps trainees develop practical analytical thinking, which is essential for real-world roles.At AAPVEX Technologies in Pune, you receive excellent guidance for your Data Analyst course from professionals with 10+ years of practical industry experience.Being based in Pune and offering a Data Analytics Offline Course, AAPVEX Technologies has in-depth knowledge of the local job market and current industry standards and demands.We regularly interact with students from areas such as Hinjewadi, Wakad, Baner, Balewadi, Kharadi, Viman Nagar, Hadapsar, Magarpatta, Aundh, Kothrud, Shivaji Nagar, and Deccan."
                )}

            </Accordion.Root>
            {/* Upcoming Batches */}
            <div className="mt-20">
                <h2 className="text-3xl font-bold text-center text-[#0b1444] mb-12">
                    Data Analytics Training Upcoming Batches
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
                    Data Analytics Course Syllabus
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



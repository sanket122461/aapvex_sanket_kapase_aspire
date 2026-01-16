"use client";


import * as Accordion from "@radix-ui/react-accordion";
import SyllabusViewer from "./SyllabusViewer";
import CareerJourney from "./CareerJourney";
import FAQSection from "./FAQSection";

export default function DataAnalytics() {
    return (
        <section className="pt-32 pb-20 max-w-7xl mx-auto px-6">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                {/* LEFT SIDE – COURSE CONTENT (8 columns) */}
                <div className="lg:col-span-8">
                    <h1 className="text-4xl font-bold text-primary mb-3">
                        Become Job-Ready in Data Analytics for High-Demand Business Roles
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
                            <button className="bg-primary text-white px-6 py-3 rounded-lg">
                                Enquire Now
                            </button>
                            <button className="border border-primary text-primary px-6 py-3 rounded-lg">
                                Book a Free Demo
                            </button>
                            <button className="bg-gray-900 text-white px-6 py-3 rounded-lg">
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

                        <form className="space-y-3">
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


            {/* Accordion SEO Content */}
            <Accordion.Root type="single" collapsible className="space-y-5 mt-16">

                {accordionItem(
                    "1",
                    "What is Data Analytics?",
                    "Data Analytics is the practice of analyzing data to identify patterns, trends, and insights that support business decisions. This field exists because organizations generate large amounts of data but need skilled professionals to convert that data into meaningful information. Data analytics is widely used across IT, finance, healthcare, e-commerce, manufacturing, and service industries. This course focuses on building practical data understanding rather than academic theory, helping learners understand how analytics is applied in real business environments to improve performance and decision-making."
                )}

                {accordionItem(
                    "2",
                    "Why Choose Data Analytics Training?",
                    "Data analytics skills are in high demand as companies rely on data to guide strategy and operations. Organizations hire data analysts to reduce risks, improve efficiency, and identify growth opportunities. This training adds strong career value by preparing learners for roles that combine analytical thinking with business understanding. Data analytics is a future-proof skill with applications across industries, making it suitable for long-term career growth. Companies prefer professionals who can interpret data clearly and communicate insights effectively."
                )}

                {accordionItem(
                    "3",
                    "Skills You Will Gain",
                    "This Data Analytics course builds high-level, practical skill areas required in professional analytics roles. Learners develop analytical thinking, data interpretation skills, and business insight capabilities. The training focuses on understanding data structures, identifying trends, and presenting insights clearly. Emphasis is placed on problem-solving, logical reasoning, and decision-support thinking. These skills help learners adapt to different industries and business scenarios without being limited to a single domain or tool."
                )}

                {accordionItem(
                    "4",
                    "Eligibility & Who Can Join",
                    "This course is suitable for graduates from any educational background who want to build a career in data analytics. Freshers can join to enter the analytics field with structured guidance. Working professionals from IT, finance, operations, sales, or support roles can upskill to move into data-driven positions. Career switchers looking for stable and high-growth opportunities can also join. The program is designed to support learners at different career stages with a practical learning approach."
                )}

                {accordionItem(
                    "5",
                    "Prerequisites to Learn Data Analytics",
                    "No prior analytics experience is mandatory to start this course. Basic understanding of numbers, willingness to think logically, and interest in data-driven decision-making are sufficient. The course follows a beginner-friendly approach and gradually builds confidence in analytics concepts. Even candidates from non-technical backgrounds or with career gaps can adapt comfortably. The focus is on clarity, structured learning, and real-world application rather than complex theory."
                )}

                {accordionItem(
                    "6",
                    "Delivery Modes",
                    "Data Analytics training is available through multiple flexible learning options. Classroom training is ideal for learners who prefer in-person interaction and structured guidance. Online instructor-led training suits working professionals and remote learners. Weekend and fast-track batches are designed for candidates who want flexibility or faster completion. All delivery modes maintain consistent learning outcomes, practical orientation, and professional mentoring."
                )}

                {accordionItem(
                    "7",
                    "Career Opportunities After Data Analytics",
                    "Data Analyst, Business Analyst, Data Operations Analyst, Reporting Analyst, Analytics Executive , Junior Data Consultant & MIS Analyst"
                )}

                {accordionItem(
                    "8",
                    "Why Choose Our Institute for Data Analytics?",
                    "Our Data Analytics training focuses on practical exposure aligned with current industry expectations. The course structure reflects how analytics is actually used in business environments. Learners receive guidance on role expectations, interview preparation, and career readiness. We emphasize skill development, analytical thinking, and clarity rather than exaggerated promises. The objective is to prepare confident professionals who can understand data and support business decisions effectively."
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

                        <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md w-full hover:bg-blue-600 hover:text-white transition">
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

                        <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md w-full hover:bg-blue-600 hover:text-white transition">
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

                        <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md w-full hover:bg-blue-600 hover:text-white transition">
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
                    <button className="bg-[#0b1444] text-white px-10 py-4 rounded-lg shadow-lg hover:bg-black transition">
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

      

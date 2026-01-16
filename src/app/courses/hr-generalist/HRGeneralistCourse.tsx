"use client";

import * as Accordion from "@radix-ui/react-accordion";
import SyllabusViewer from "./SyllabusViewer";
import CareerJourney from "./CareerJourney";
import FAQSection from "./FAQSection";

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
                            <button className="bg-primary text-white px-6 py-3 rounded-lg">
                                Enquire Now for Course Details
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
                    "What is HR Generalist?",
                    "HR Generalist is a core human resource role responsible for managing multiple HR functions within an organization. This role exists to handle day-to-day HR operations such as employee coordination, HR documentation, basic compliance support, and people-related processes. HR Generalists play a key role in connecting employees, management, and company policies. The HR Generalist course is designed to prepare candidates for real-world HR environments rather than just academic concepts. These skills are relevant across IT companies, service industries, manufacturing units, startups, and corporate offices."
                )}

                {accordionItem(
                    "2",
                    "Why Choose HR Generalist Training?",
                    "HR Generalist training is valuable because HR professionals are required in every organization, regardless of industry size or domain. Companies prefer HR Generalists who can handle multiple responsibilities instead of focusing on only one HR function. This course increases career flexibility and job stability by preparing learners for practical HR roles. Organizations hire HR Generalists to manage workforce operations, support employee engagement, and ensure smooth HR processes. For those starting or shifting careers, HR Generalist training provides a strong foundation in human resources."
                )}

                {accordionItem(
                    "3",
                    "Skills You Will Gain",
                    "This HR Generalist course focuses on developing practical HR skill areas required in professional workplaces. Learners gain exposure to HR operations, employee lifecycle understanding, workplace communication, and HR process coordination. The training builds confidence in handling people-related scenarios, internal HR workflows, and basic organizational policies. These skills are transferable across industries and suitable for both growing companies and established organizations."
                )}

                {accordionItem(
                    "4",
                    "Eligibility & Who Can Join",
                    "This course is suitable for graduates from any educational background who want to build a career in human resources. Freshers can join to enter the HR field with clarity and practical understanding. Working professionals already involved in HR, administration, or operations can upgrade their skills for better roles. Career switchers from non-HR backgrounds can transition into HR with structured learning and guidance."
                )}

                {accordionItem(
                    "5",
                    "Prerequisites to Learn HR Generalist",
                    "There are no strict prerequisites to start HR Generalist training. Prior HR experience is not mandatory. Basic communication skills, willingness to learn, and interest in people management are sufficient. Even candidates with career gaps or non-technical backgrounds can comfortably adapt to the learning process."
                )}

                {accordionItem(
                    "6",
                    "Delivery Modes",
                    "The HR Generalist training program is available in classroom, online instructor-led, weekend, and fast-track formats. All modes maintain consistent learning outcomes and practical exposure."
                )}

                {accordionItem(
                    "7",
                    "Career Opportunities After HR Generalist",
                    "HR Generalist, HR Executive, HR Operations Executive, HR Coordinator, Talent Acquisition Executive, People Operations Associate, and HR Administrator."
                )}

                {accordionItem(
                    "8",
                    "Why Choose Our Institute for HR Generalist?",
                    "Our HR Generalist training is designed with a strong practical focus aligned to current industry expectations. The course reflects real HR workflows followed by companies in India. Learners receive interview preparation and career guidance to become confident and job-ready HR professionals."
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

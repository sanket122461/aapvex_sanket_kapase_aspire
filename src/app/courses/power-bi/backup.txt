"use client";


import * as Accordion from "@radix-ui/react-accordion";
import SyllabusViewer from "./SyllabusViewer";
import CareerJourney from "./CareerJourney";
import FAQSection from "./FAQSection";
import TrustMetrics from "./TrustMetric";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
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

export default function PowerBi() {
    return (
        <section className="pt-32 pb-20 max-w-7xl mx-auto px-6">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                {/* LEFT SIDE – COURSE CONTENT (8 columns) */}
                <div className="lg:col-span-8">
                    <h1 className="text-4xl font-bold text-primary mb-3">
                        Become Job-Ready in Power BI for High-Demand Data Roles
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Practical Power BI training focused on real business reporting and decision-making.
                        <br />
                        <b>Who is this for : </b>
                        Freshers, working professionals, and career switchers entering data and analytics roles.
                    </p>

                    <div className="bg-white shadow rounded-xl p-6 mb-6">
                        <h2 className="text-xl font-semibold mb-4">Key Benefits</h2>

                        <ul className="list-disc pl-6 space-y-2">
                            <li>Learn how companies turn data into insights</li>
                            <li>Industry-aligned training for real reporting scenarios</li>
                            <li>Interview-focused preparation for analytics roles</li>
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

                {accordionItem(
                    "1",
                    "What is Power BI?",
                    "Power BI is a business intelligence and data visualization platform used by organizations to analyze data and create interactive reports for decision-making. This course exists to help learners understand how raw business data is converted into meaningful insights. Power BI is widely used across IT, finance, sales, operations, and management teams. Companies rely on Power BI professionals to track performance, identify trends, and support business decisions. Learning Power BI makes candidates relevant for data-driven roles across industries in India and global markets."
                )}

                {accordionItem(
                    "2",
                    "Why Choose Power BI Training?",
                    "Power BI skills are in high demand as organizations move toward data-driven decision-making. Companies prefer professionals who can analyze data and present insights clearly to business teams. This training adds strong career value by preparing learners for analytics and reporting roles used across departments. Power BI professionals help management understand performance, reduce manual reporting, and improve efficiency. For freshers and career switchers, Power BI training provides a practical entry point into the data and analytics domain with wide industry relevance."
                )}

                {accordionItem(
                    "3",
                    "Skills You Will Gain",
                    "This Power BI course focuses on building high-impact analytical and reporting skill areas. Learners gain understanding of data analysis concepts, business reporting logic, and insight generation. The training builds confidence in working with structured data, identifying trends, and presenting information in a clear and professional manner. Emphasis is placed on analytical thinking, data interpretation, and business communication rather than theory. These skills are transferable across roles and industries that rely on data for decision-making."
                )}

                {accordionItem(
                    "4",
                    "Eligibility & Who Can Join",
                    "This course is suitable for graduates from any background who want to build a career in data and analytics. Freshers can join to enter analytics roles with practical understanding. Working professionals from IT, finance, sales, operations, or support roles can upskill to improve career growth. Career switchers looking to move into data-driven roles can also join. The program is designed to support learners at different career stages with a clear and structured learning approach."
                )}

                {accordionItem(
                    "5",
                    "Prerequisites to Learn Power BI",
                    "No prior analytics or coding experience is mandatory to start Power BI training. Basic computer knowledge, logical thinking, and interest in data analysis are sufficient. The course follows a beginner-friendly approach and gradually builds analytical confidence. Even candidates from non-technical backgrounds can learn Power BI comfortably with guided practice. The focus is on understanding business data and insights rather than complex technical concepts."
                )}

                {accordionItem(
                    "6",
                    "Delivery Modes",
                    "Power BI training is available through flexible learning formats. Classroom training is suitable for learners who prefer face-to-face interaction and structured learning. Online instructor-led training works well for working professionals and remote learners. Weekend and fast-track batches are available for candidates who need flexible or accelerated schedules. All delivery modes maintain consistent learning outcomes and practical orientation."
                )}

                {accordionItem(
                    "7",
                    "Career Opportunities After Power BI",
                    "Power BI Developer, Data Analyst, Business Intelligence Analyst, Reporting Analyst, MIS Executive , Data Visualization Specialist ,Business Analyst"
                )}

                {accordionItem(
                    "8",
                    "Why Choose Our Institute for Power BI?",
                    "Our Power BI training focuses on practical exposure aligned with real industry reporting requirements. The course structure is designed based on how organizations actually use data for decision-making. Learners receive guidance on role expectations, interview preparation, and analytics career readiness. We focus on realistic skill development rather than exaggerated claims. The goal is to prepare confident professionals who can apply Power BI skills in real business environments."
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

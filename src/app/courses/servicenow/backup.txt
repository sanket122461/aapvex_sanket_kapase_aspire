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


export default function ServiceNow() {
    return (
        <section className="pt-32 pb-20 max-w-7xl mx-auto px-6">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                {/* LEFT SIDE – COURSE CONTENT (8 columns) */}
                <div className="lg:col-span-8">
                    <h1 className="text-4xl font-bold text-primary mb-3">
                        Become Job-Ready in ServiceNow for High-Demand IT Roles
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Practical ServiceNow training aligned with real enterprise IT workflows.
                        <br />
                        <b>Who is this for:</b>
                        Freshers, IT professionals, and career switchers aiming for ServiceNow roles.
                    </p>

                    <div className="bg-white shadow rounded-xl p-6 mb-6">
                        <h2 className="text-xl font-semibold mb-4">Key Benefits</h2>

                        <ul className="list-disc pl-6 space-y-2">
                            <li>Learn how companies manage IT services using ServiceNow</li>
                            <li>Industry-aligned training focused on real business scenarios</li>
                            <li>Interview-oriented preparation for ServiceNow job roles</li>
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
                    "What is ServiceNow?",
                    "ServiceNow is a cloud-based platform used by organizations to manage IT services, business workflows, and internal operations efficiently. This course exists to help learners understand how modern enterprises automate processes, handle incidents, and deliver services using a centralized system. ServiceNow is widely adopted by IT companies, global enterprises, and service-driven organizations. Learning ServiceNow helps professionals gain exposure to real-world IT service environments, making them relevant for roles that support digital transformation and operational efficiency."
                )}

                {accordionItem(
                    "2",
                    "Why Choose ServiceNow Training?",
                    "ServiceNow skills are in high demand as companies focus on automation and efficient service delivery. Organizations prefer professionals who understand how IT and business workflows are managed on a single platform. This training adds strong career value by preparing candidates for roles that support IT operations and enterprise processes. Companies hire ServiceNow professionals to improve service quality, reduce manual effort, and ensure smooth internal operations. The course helps learners align their profiles with current hiring trends in the IT service management domain."
                )}

                {accordionItem(
                    "3",
                    "Skills You Will Gain",
                    "This ServiceNow course focuses on building high-level, practical skill areas required in enterprise IT environments. Learners gain an understanding of IT service workflows, business process automation concepts, and system-based operations. The training builds confidence in working within structured IT platforms and handling real operational scenarios. Emphasis is placed on functional understanding, logical thinking, and process clarity rather than deep technical coding or syllabus-heavy learning."
                )}

                {accordionItem(
                    "4",
                    "Eligibility & Who Can Join",
                    "This course is suitable for graduates from any background who want to start or grow a career in ServiceNow. Freshers can join to enter the IT service domain with structured guidance. Working professionals from IT support, operations, or technical roles can upskill for better opportunities. Career switchers from non-IT backgrounds can also transition into ServiceNow roles with proper training. The program supports learners at different career stages with a practical and beginner-friendly approach."
                )}

                {accordionItem(
                    "5",
                    "Prerequisites to Learn ServiceNow",
                    "No prior ServiceNow experience is required to start this course. Basic computer knowledge, interest in IT systems, and willingness to learn structured workflows are sufficient. The training follows a step-by-step approach to build understanding gradually. Even candidates with limited technical exposure or career gaps can adapt comfortably. The focus is on building confidence, clarity, and job-relevant knowledge rather than overwhelming learners with complex technical details."
                )}

                {accordionItem(
                    "6",
                    "Delivery Modes",
                    "ServiceNow training is available through flexible learning options to suit different schedules. Classroom training is ideal for learners who prefer face-to-face interaction and guided learning. Online instructor-led training is suitable for working professionals and remote learners. Weekend and fast-track batches are available for candidates who want flexible or accelerated learning. All delivery modes ensure consistent learning outcomes and practical exposure."
                )}

                {accordionItem(
                    "7",
                    "Career Opportunities After ServiceNow",
                    "ServiceNow Developer, ServiceNow Administrator, ServiceNow Consultant, IT Service Management Analyst , ServiceNow Support Analyst & IT Operations Executive."
                )}

                {accordionItem(
                    "8",
                    "Why Choose Our Institute for ServiceNow?",
                    "Our ServiceNow training focuses on practical exposure aligned with real industry expectations. The course structure is designed based on how ServiceNow is used in actual organizations. Learners receive guidance on role expectations, interview preparation, and career readiness. We emphasize skill development and realistic outcomes rather than exaggerated claims. The objective is to prepare confident professionals who understand enterprise IT workflows and ServiceNow environments."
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

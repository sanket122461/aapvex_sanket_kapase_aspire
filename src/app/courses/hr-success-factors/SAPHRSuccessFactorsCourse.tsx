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

export default function SAPHRSuccessFactorsCourse() {
    return (
        <section className="pt-32 pb-20 max-w-7xl mx-auto px-6">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                {/* LEFT SIDE – COURSE CONTENT (8 columns) */}
                <div className="lg:col-span-8">
                    <h1 className="text-4xl font-bold text-primary mb-3">
                        Become Job-Ready in SAP HR SuccessFactors for Global HR Careers
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Practical SAP HR SuccessFactors training aligned with real corporate HR systems.
                        <br />
                        <b>Who is this for : </b>
                        Freshers, HR professionals, and career switchers aiming for SAP-based HR roles.

                    </p>

                    <div className="bg-white shadow rounded-xl p-6 mb-6">
                        <h2 className="text-xl font-semibold mb-4">Key Benefits</h2>

                        <ul className="list-disc pl-6 space-y-2">
                            <li>Learn how companies manage HR digitally using SAP SuccessFactors</li>
                            <li>Industry-aligned training focused on real HR processes</li>
                            <li>Interview-oriented preparation for SAP HR roles</li>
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
                    "What is SAP HR SuccessFactors?",
                    "SAP HR SuccessFactors is a cloud-based human capital management solution used by organizations to manage employee data, HR processes, and workforce operations digitally. This course exists to bridge the gap between traditional HR knowledge and modern HR technology used by companies today. SAP HR SuccessFactors is widely adopted across global enterprises and Indian organizations to streamline HR operations. Learning this platform helps professionals understand how HR processes are executed in real business environments, making the role more structured, data-driven, and scalable across industries."
                )}

                {accordionItem(
                    "2",
                    "Why Choose SAP HR SuccessFactors Training?",
                    "SAP HR SuccessFactors skills are in high demand as companies move towards cloud-based HR systems. Organizations prefer professionals who understand HR technology along with functional HR knowledge. This training adds strong career value by preparing candidates for roles that support and manage enterprise HR platforms. Companies hire SAP HR SuccessFactors professionals to improve HR efficiency, manage employee lifecycle processes, and support digital HR transformation. The course helps learners align their profiles with current hiring expectations in the SAP HR ecosystem."
                )}

                {accordionItem(
                    "3",
                    "Skills You Will Gain",
                    "This SAP HR SuccessFactors course focuses on building high-level, practical skill areas required in professional HR technology roles. Learners gain an understanding of digital HR processes, employee data handling, system-based HR workflows, and business process alignment. The training improves confidence in working with enterprise HR environments and corporate HR systems. Emphasis is placed on functional understanding, problem-solving, and process clarity rather than deep technical configurations or syllabus-heavy learning."
                )}

                {accordionItem(
                    "4",
                    "Eligibility & Who Can Join",
                    "This course is suitable for graduates from any background who want to build a career in SAP HR. Freshers can join to enter the HR technology domain with structured guidance. Working professionals from HR, payroll, administration, or operations can upskill to move into SAP-based HR roles. Career switchers looking for stable and globally relevant HR careers can also join. The program is designed to support learners at different career stages with a practical learning approach."
                )}

                {accordionItem(
                    "5",
                    "Prerequisites to Learn SAP HR SuccessFactors",
                    "No prior SAP experience is mandatory to start this course. Basic understanding of HR concepts, interest in HR systems, and willingness to learn structured processes are sufficient. The training follows a beginner-friendly approach and gradually builds familiarity with SAP HR environments. Even candidates with limited technical exposure or career gaps can adapt comfortably. The focus is on building confidence and clarity rather than overwhelming learners with complex technical details."
                )}

                {accordionItem(
                    "6",
                    "Delivery Modes",
                    "SAP HR SuccessFactors training is available through flexible learning options. Classroom training is ideal for candidates who prefer in-person interaction and structured learning. Online instructor-led training suits working professionals and remote learners. Weekend and fast-track batches are designed for those who want flexible or accelerated learning schedules. All delivery modes maintain consistent learning outcomes, practical orientation, and professional guidance."
                )}

                {accordionItem(
                    "7",
                    "Career Opportunities After SAP HR SuccessFactors",
                    "SAP HR SuccessFactors Consultant, SAP HCM Executive, HR Systems Analyst,SAP HR Support Consultant, SAP HR Functional Consultant."
                )}

                {accordionItem(
                    "8",
                    "Why Choose Our Institute for SAP HR SuccessFactors?",
                    "Our SAP HR SuccessFactors training focuses on practical exposure aligned with real industry expectations. The course structure is designed based on how SAP HR systems are used in actual organizations. Learners receive guidance on role expectations, interview preparation, and career readiness. We focus on realistic outcomes and skill development rather than exaggerated claims. The objective is to prepare confident professionals who understand both HR processes and SAP HR environments."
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

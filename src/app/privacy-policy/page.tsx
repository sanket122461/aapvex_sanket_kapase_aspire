import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | AAPVEX Technologies",
    description:
        "Read the Privacy Policy of AAPVEX Technologies to understand how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
    return (
        <main className="bg-gradient-to-b from-gray-50 to-white min-h-screen">
            <section className="max-w-5xl mx-auto px-6 py-32">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#0b1444] mb-2">
                        Privacy Policy
                    </h1>
                    <p className="text-sm text-gray-500">
                        AAPVEX Technologies · Effective Date: 14 January 2026
                    </p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-xl shadow-md p-8 text-gray-700 leading-normal">
                    <div className="space-y-4">
                        {/* Intro */}
                        <p className="m-0">
                            At <strong>AAPVEX Technologies</strong> , we understand that when you share your details with us, you’re trusting us with something personal. As someone who has spoken to students, parents, and working professionals for many years, <strong>I know privacy is not just a rule—it’s a responsibility.</strong> We take that responsibility seriously.
                        </p>

                        
                        <div>
                            <p className="mt-1">
                                This page explains, <strong>in simple words</strong>, what information we collect from you, why we need it, and how we handle it. If you are using our website or reaching out to us for guidance, it means you are comfortable with what is written here.
                            </p>
                        </div>
                        <div>
                            <p className="mt-1">
                                When you contact us or fill out a form, we may <strong>ask for basic details like your name, phone number, or email address.</strong> Sometimes, you may also share your education or work background so we can guide you properly. Like most websites, we also see basic technical information such as which browser you are using or how much time you spent on a page. This happens automatically and helps us understand what people are actually looking for. <strong>We only collect this information when you choose to share it or when you browse our site.</strong>
                            </p>
                        </div>
                        <div>
                            <p className="mt-1">
                                We use your information mainly to respond to you properly. <strong>If you ask about a course, we reply.</strong> If you want guidance, we call or mail you. It also helps us keep our website useful and simple, based on what visitors actually use. Sometimes, we may reach out to share details about courses, demos, or guidance sessions—but only if it is relevant. We do not sell your details, we do not rent them out, and we do not pass them around to other companies.
                            </p>
                        </div>
                        <div>
                            <p className="mt-1">
                                Our website may use cookies. These are small files that help us understand how people move around the site and what pages are helpful. <strong>Cookies do not tell us who you are personally.</strong> If you don’t like cookies, you can switch them off in your browser settings. The website will still work.
                            </p>
                        </div>
                        <div>
                            <p className="mt-1">
                                        We take <strong>reasonable steps</strong> to keep your information safe. This includes basic technical and internal controls so that your data is not misused or accessed by the wrong people. That said, the internet is never fully risk-free. We do our part, but sharing information online always involves some level of personal judgment.
                            </p>
                        </div>
                        <div>
                            <p className="mt-1">
                                At times, we use reliable third-party tools—for example, to understand website traffic or to manage enquiries better. These tools are chosen carefully, and they are expected to keep your information confidential. If our website links to any other site, their privacy rules are their own. We encourage you to read them separately.
                            </p>
                        </div>
                        <div>
                            <p className="mt-1">
                                <strong>We don’t keep your information forever.</strong> We hold on to it only for as long as it is genuinely needed—either to help you, to keep records, or to meet legal requirements. Once it’s no longer required, it’s removed.
                            </p>
                        </div>
                        <div>
                            <p className="mt-1">
                                You are always in control of your information. If you want to know what details we have, or if you want <strong>something corrected or deleted</strong>, you can ask. If you no longer want to hear from us, you can say so at any time. Just reach out, and we’ll take care of it.
                            </p>
                        </div>
                        <div>
                            <p className="mt-1">
                                Our services are meant for adults. We do not knowingly collect information from anyone below 18 years of age.
                            </p>
                        </div>
                        <div>
                            <p className="mt-1">
                                From time to time, we may <strong>update this policy</strong> if something changes in how we work or how the law works. When that happens, the updated date will be mentioned on this page.
                            </p>
                        </div>
                        <div>
                            <p className="mt-1">
                                <strong>If you have any questions,</strong> doubts, or concerns about privacy or data, don’t hesitate to contact us. We believe clarity builds trust.
                            </p>
                        </div>

                        

                        {/* Contact */}
                        <div className="border-t pt-4 text-center">
                            <h2 className="text-lg font-semibold text-[#0b1444] m-0">
                                AAPVEX Technologies
                            </h2>
                            
                            <a
                                href="mailto:contact@aapvextechnologies.com"
                                className="text-blue-600 font-medium hover:underline"
                            >
                                contact@aapvextechnologies.com
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

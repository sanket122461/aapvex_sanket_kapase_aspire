import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | AAPVEX Technologies",
  description:
    "Read the Terms & Conditions of AAPVEX Technologies to understand the rules, policies, and guidelines for using our services and courses.",
};

export default function TermsConditionsPage() {
  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-100 via-white to-blue-100 py-32">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0b1444] mb-4">
            Terms & Conditions
          </h1>
          <p className="text-gray-600 text-lg">
            Welcome to AAPVEX Technologies. 
          </p>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="space-y-12">
          {/* Section 1 */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-8 border-blue-600">
            <h2 className="text-2xl font-semibold text-[#0b1444] mb-4">Welcome</h2>
            <p className="text-gray-700 leading-relaxed">
              If you are visiting our website or speaking with our team and planning to join our programs then this term and conditions applied for you .I always suggest students to read this once calmly  because we have to clear everything from both side. Not keeping hidden conditions.    If you are scrolling to our website then it means your are comfortable with our terms and condition. If you feel unclear or uncomfortable then it is better to ask us before proceed further which will avoid the confusion occurs later.
            </p>
          </div>

          {/* Section 2 */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-8 border-green-500">
            <h2 className="text-2xl font-semibold text-[#0b1444] mb-4">Courses & Training</h2>
            <p className="text-gray-700 leading-relaxed">
              About our courses and training content whatever you will see on our website or brochure it is mean to give an and general idea about that course. Training structure is not fixed forever because the topic schedule content even the way the sessions are taking may also changes it is because of changing the work practices, updating the tools or mix of the batches learning level but our intention is always to keep our training relevant.
            </p>
          </div>

          {/* Section 3 */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-8 border-purple-500">
            <h2 className="text-2xl font-semibold text-[#0b1444] mb-4">Eligibility & Enrollment</h2>
            <p className="text-gray-700 leading-relaxed">
              The course details ,session plans are usually shared after the enrollment or during orientation.Every course required some basic eligibility criteria so it is important to share the correct information not to share the false information. if it is occur after the completion of the course or during the course the enrollment will be cancelled and in such cases the paid Fees will not returned.
            </p>
          </div>

          {/* Section 4 */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-8 border-yellow-500">
            <h2 className="text-2xl font-semibold text-[#0b1444] mb-4">Fees & Refunds</h2>
            <p className="text-gray-700 leading-relaxed">
              The fee structure are discuss the during the counselling by our team or at the time of joining one speed they are not transferable . And this we have agreed it in writing. Reference will be applicable or handled strictly as per the refund policy shared with you. Once training is started the refund will never process so think of this before joining the course. 
            </p>
          </div>

          {/* Section 5 */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-8 border-red-500">
            <h2 className="text-2xl font-semibold text-[#0b1444] mb-4">Conduct & Materials</h2>
            <p className="text-gray-700 leading-relaxed">
              We support our learner with preparation of interview, resume building and understanding the workplace expectations . We do not make fake  promise like  jobs, salary hike or specific outcome . Total depends on you that what you are giving efforts , your learning attitude ,the market situation and how you present during your interview .The training materials provided by Aapvex Technologies like recording ,documents, videos or notes and website content any kind of knowledge sharing without our permission is not allowed . It  involves sharing, copying ,forwarding ,selling or using this material for any kind of commercial use will be strictly prohibited.
            </p>
          </div>

          {/* Section 6 */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-8 border-indigo-500">
            <h2 className="text-2xl font-semibold text-[#0b1444] mb-4">Career Guidance & Responsibility</h2>
            <p className="text-gray-700 leading-relaxed">
              We are expecting from learners to behave professionally whether during online session or offline session the disruptive behaviour, misuse of content ,use of bad words or anything in appropriate will be the reason to remove from that program and in such cases the fees will be not transferred or refunded.We are expecting our learner that while using our website use it responsibly , if any activity showing misuse of our website or disturbing functioning will not be acceptable.Sometimes due to technical issue the website will be down at that time we request users to be patient in such type of situation.    Aapvex  Technologies will provide training ,guidance as well as counselling to their career road map but Aapvex is not responsible for taking any career decision . This is the individual choice of the candidate. 
            </p>
          </div>

          {/* Section 7 */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-8 border-teal-500">
            <h2 className="text-2xl font-semibold text-[#0b1444] mb-4">Website & External Links</h2>
            <p className="text-gray-700 leading-relaxed">
              Sometimes our website content contains  links to the external websites for reference but controlling of that external website is not our responsibility and we are not responsible for their content and practices.
            </p>
          </div>

          {/* Section 8 */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-8 border-pink-500">
            <h2 className="text-2xl font-semibold text-[#0b1444] mb-4">Updates & Legal</h2>
            <p className="text-gray-700 leading-relaxed">
              The term and conditions may be updated when required . The latest version of the terms and condition always available on our website .If you continue to use our services then you are accepting our updated terms and conditions.All matters related to this terms and condition will fall under Indian Law and any disputes will be handled only within Indian jurisdiction.
            </p>
          </div>

          {/* Contact Section */}
          <div className="bg-gray-100 rounded-xl p-6 text-center">
            <h3 className="text-xl font-semibold text-[#0b1444] mb-2">Contact Us</h3>
            <p className="text-gray-700 mb-2">
              For clarification of any point you can feel free and contact us at provided contact details on our website.
            </p>
            <a
              href="mailto:contact@aapvex.com"
              className="text-blue-600 font-medium hover:underline"
            >
              contact@aapvex.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

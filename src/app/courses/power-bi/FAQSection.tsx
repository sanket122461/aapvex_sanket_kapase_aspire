"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is SAP HR SuccessFactors?",
    answer:
      "SAP HR SuccessFactors is a cloud-based Human Capital Management solution that helps organizations manage HR functions efficiently.",
  },
  {
    question: "Who can enroll in this course?",
    answer:
      "This course is ideal for freshers, HR professionals, and anyone interested in building a career in SAP HR.",
  },
  {
    question: "Do you provide a certificate after completion?",
    answer:
      "Yes, you will receive a certificate upon successfully completing the course.",
  },
  {
    question: "Is this course online or offline?",
    answer:
      "The course is completely online with live sessions and recorded lectures for flexible learning.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="pt-12 pb-20 max-w-7xl mx-auto px-6">
      <h2 className="text-3xl font-bold text-center text-[#0b1444] mb-12">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg shadow-sm"
          >
            <button
              className="w-full text-left px-6 py-4 flex justify-between items-center text-lg font-medium text-[#0b1444] hover:bg-gray-50 transition"
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
              <span className="ml-2">
                {activeIndex === index ? "-" : "+"}
              </span>
            </button>
            {activeIndex === index && (
              <div className="px-6 py-4 text-gray-700 border-t border-gray-200">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// FAQSection.jsx
import React, { useState } from "react";

const faqs = [
  {
    question: "Are the KGiSL Skillryt courses offered online or offline?",
    answer:
      "We offer online and offline certification courses. You can get hands-on training in either type of class – on-campus or virtual. So, choose the one that best fits your learning style.",
  },
  {
    question: "How long does it take to complete a course at KGiSL Skillryt?",
    answer:
      "Course durations vary depending on the program, ranging from a few weeks to several months. Each course is designed to balance depth with flexibility.",
  },
  {
    question: "What certificates will I get upon course completion?",
    answer:
      "Upon successful completion, you’ll receive an industry-recognized certificate that validates your skills and enhances your career opportunities.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <span className="w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 text-2xl shadow-sm">
              💬
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Your Questions, Answered
          </h2>
          <p className="mt-2 text-gray-500">
            Clear, helpful answers to the things you’re curious about.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white border rounded-xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full flex justify-between items-center text-left px-5 py-4 focus:outline-none"
              >
                <span className="font-semibold text-gray-800">
                  {faq.question}
                </span>
                <span className="text-xl text-gray-500">
                  {openIndex === idx ? "−" : "+"}
                </span>
              </button>
              {openIndex === idx && (
                <div className="px-5 pb-4 text-gray-600 text-sm md:text-base">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

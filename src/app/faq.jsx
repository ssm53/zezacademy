"use client";

import { useState } from "react";

const FAQ = () => {
  const [openQuestion, setOpenQuestion] = useState(null);

  const toggleQuestion = (index) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  const faqs = [
    {
      question: "Do you really only focus on Australian Migration Law Firms",
      answer:
        "Yes, we've spent 3 months analysing the Aussie migration market and perfecting our product and service. ",
    },
    {
      question: "How do you help Autralian Migration Agencies?",
      answer: "Paid ads + Web design + SEO + (our secret sauce - AI Automations specifically for Aussie Migration Agencies.)",
    },
    // {
    //   question: "Is there a guarantee?",
    //   answer: "Yes, if we dont deliver results, we work for free until we do",
    // },
    {
      question: "How do I get started",
      answer: "Book a call with us.",
    },
  ];

  return (
    <section id="faq" className="bg-black text-white py-16 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold text-center">
          Frequently Asked Questions
        </h2>
        <p className="mt-4 text-gray-400 text-lg text-center">
          Everything you need to know about our services.
        </p>

        {/* FAQ Items */}
        <div className="mt-12 space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-800 p-6 rounded-lg shadow-lg cursor-pointer"
              onClick={() => toggleQuestion(index)}
            >
              {/* Question */}
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">{faq.question}</h3>
                <span className="text-teal-400 text-2xl">
                  {openQuestion === index ? "-" : "+"}
                </span>
              </div>

              {/* Answer */}
              {openQuestion === index && (
                <p className="text-gray-400 mt-4">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

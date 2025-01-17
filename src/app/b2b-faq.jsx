"use client";

import { useState } from "react";

const B2BFaq = () => {
  const [openQuestion, setOpenQuestion] = useState(null);

  const toggleQuestion = (index) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  const faqs = [
    {
      question: "How many automated messages can your system send?",
      answer:
        "It's up to you but we recommend over 40,000 outreach messages a year. ",
    },
    {
      question: "How do you personalise your outreach message?",
      answer:
        "We use the power of AI here. We focus on ensuring each message feels like we did 10 minutes of research on the lead before reaching out to them. ",
    },
    {
      question: "How do you source leads?",
      answer:
        "In addition to using AI smartly, this is our secret sauce. We are able to source emails of decision makers from a variety of places such as Linkedin, job websites, and many others. ",
    },
    {
      question: "How do you build these automations?",
      answer: "We use custom code + a combination of various tools.",
    },
    {
      question: "Is there a guarantee?",
      answer:
        "Yes we guarantee you qualified leads, or we work for you free until we get you results.",
    },
    {
      question: "How do I get started?",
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

export default B2BFaq;

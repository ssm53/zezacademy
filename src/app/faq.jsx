"use client";

import { useState } from "react";

const FAQ = () => {
  const [openQuestion, setOpenQuestion] = useState(null);

  const toggleQuestion = (index) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  const faqs = [
    {
      question: "How does your AI Sales System generate qualified leads?",
      answer:
        "1) We scrape emails of decision makers from companies that fit your criteria. \n 2) We then analyse the lead/company on Google/LinkedIn \n 3) We then clean data for future use \n 4) We craft a personalised message for each lead \n 5) We send them a messaeg \n 6) If they don't reply, we automatically send a follow-up message. \n 7) All information will be stored in your Google Sheets. ",
    },
    {
      question: "What other automations do you provide?",
      answer:
        "Any type really, but it is important to only apply automations where applicable and not just add it for the sake of it. For me to know this, understanding your business processes is key.",
    },
    {
      question: "How does pay-per-lead pricing work?",
      answer:
        "With pay-per-lead, you only pay for the qualified leads we generate for you. This ensures mutual benefit and no upfront risk for you.",
    },
    {
      question: "What industries do you work with?",
      answer:
        "We specialize in working with B2B businesses but can tailor our services to other industries based on your needs.",
    },
    {
      question: "Is there a guarantee?",
      answer: "Yes, we will work for you for free until we deliver results.",
    },
    {
      question: "Do you offer installment plans for the setup fee?",
      answer:
        "Yes, our setup fee can be paid in installments to make it more convenient for you to get started.",
    },
    {
      question: "How do I get started?",
      answer: "Simply Whatsapp us",
    },
  ];

  return (
    <section className="bg-black text-white py-16 px-6 md:px-16">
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

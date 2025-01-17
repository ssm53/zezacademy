"use client";
import { FaCheckCircle } from "react-icons/fa";

const B2BHero = () => {
  // Smooth Scroll Handler
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className="h-[calc(100vh-64px)] bg-black text-white flex flex-col justify-center items-center text-center px-6">
      <span className="text-sm tracking-wide text-teal-400 uppercase">
        Automate Your Lead Acquisition
      </span>
      <h1 className="text-3xl md:text-6xl font-bold mt-4 leading-snug">
        We build custom automated AI sales systems for B2B founders
      </h1>
      {/* <h4 className="text-xl md:text-3xl font-bold mt-4 leading-snug">
        Get qualified leads automatically without any effort
      </h4> */}
      <p className="mt-4 text-base md:text-lg text-gray-400 max-w-md md:max-w-2xl">
        100% <span className="italic">satisfaction guarantee</span>, or we work
        for free
      </p>

      {/* Tick Points */}
      <div className="mt-6 text-left text-gray-400 space-y-2 max-w-md md:max-w-2xl">
        <div className="flex items-center space-x-2">
          <FaCheckCircle className="text-teal-400" />
          <p className="text-sm md:text-base">Get qualified meetings</p>
        </div>
        <div className="flex items-center space-x-2">
          <FaCheckCircle className="text-teal-400" />
          <p className="text-sm md:text-base">Target international clients</p>
        </div>
        <div className="flex items-center space-x-2">
          <FaCheckCircle className="text-teal-400" />
          <p className="text-sm md:text-base">Build once, use system forever</p>
        </div>
      </div>
      <div className="mt-8 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
        <button
          className="bg-gradient-to-r from-teal-400 to-blue-600 py-3 px-6 rounded text-white font-medium hover:bg-blue-600"
          onClick={() =>
            window.open(
              "https://calendly.com/shaun-cappyautomations/30min",
              "_blank"
            )
          }
        >
          Book Intro Call →
        </button>
        {/* <button
          className="bg-transparent border-2 border-white py-3 px-6 rounded text-white font-medium hover:bg-gray-700"
          onClick={() => handleScroll("other-services")}
        >
          View Other Services
        </button> */}
      </div>
    </section>
  );
};

export default B2BHero;

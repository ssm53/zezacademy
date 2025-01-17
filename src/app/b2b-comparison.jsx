"use client";

import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const B2BComparison = () => {
  return (
    <section className="bg-black text-white px-6 py-16 md:px-16 md:py-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Section */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            What 99% of SDRs/lead gen agencies do
          </h3>
          <p className="text-gray-400 mb-6">
            Let’s target all CFOs at manufacturing companies with 1000+
            employees.
          </p>
          <div className="space-y-4">
            {/* List Items */}
            <div className="flex items-start space-x-2">
              <FaTimesCircle className="text-red-500 mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">Generic Outreach:</span>{" "}
                Messaging is too broad and fails to resonate with prospect's
                unique pain points.
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <FaTimesCircle className="text-red-500 mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">Missed Opportunities:</span> You
                might overlook potential clients who need your help but don’t
                fit the usual criteria.
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <FaTimesCircle className="text-red-500 mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">Wasted Resources:</span> Time
                and effort are spent on leads that aren’t interested, leading to
                you losing money and time.
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <FaTimesCircle className="text-red-500 mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">Advertising Cost Spiral:</span>{" "}
                When generic cold emails fail to convert, companies panic-pivot
                to paid ads, wasting cash on pricey PPC campaigns and inflated
                CPAs.
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <FaTimesCircle className="text-red-500 mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">Opportunity Cost Creep:</span>{" "}
                While your team wastes time on unqualified prospects,
                competitors are closing deals.
              </p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="bg-gray-700 p-6 rounded-lg shadow-lg">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            The "Cappy Automations Way"
          </h3>
          <p className="text-gray-400 mb-6">
            Let’s target companies struggling with cash flow management or
            looking to automate their financial reporting processes.
          </p>
          <div className="space-y-4">
            {/* List Items */}
            <div className="flex items-start space-x-2">
              <FaCheckCircle className="text-teal-400 mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">Personalized Messaging:</span>{" "}
                We speak directly to the issues your prospects face, making them
                more relevant and timely.
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <FaCheckCircle className="text-teal-400 mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">Better Conversion Rates:</span>{" "}
                Prospects are more likely to buy from you when they see you
                solving their problems.
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <FaCheckCircle className="text-teal-400 mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">
                  No Time Wasted on Prospecting:
                </span>{" "}
                We target leads that really need your services, making your
                outreach more effective.
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <FaCheckCircle className="text-teal-400 mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">Build Trust:</span> Showing you
                understand their challenges helps build long-term relationships.
              </p>
            </div>
            <div className="flex items-start space-x-2">
              <FaCheckCircle className="text-teal-400 mt-1" />
              <p className="text-sm md:text-base">
                <span className="font-semibold">
                  Faster Revenue Generation:
                </span>{" "}
                By targeting the most relevant prospects, the Cappy Automations
                Way shortens the sales cycle and accelerates growth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default B2BComparison;

"use client";

const OtherServices = () => {
  return (
    <section
      id="other-services"
      className="bg-black text-white py-16 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Tagline */}
        <div className="flex justify-center">
          <span className="text-sm uppercase tracking-wider text-teal-400 bg-gray-800 px-4 py-1 rounded-full">
            Services
          </span>
        </div>

        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold mt-4">Other Services</h2>
      </div>

      {/* Grid of Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
        {/* Service 1 */}
        <div className="flex space-x-4">
          <div className="bg-gray-800 w-12 h-12 flex items-center justify-center rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="teal"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10l4.553 2.276a2 2 0 010 3.448L15 18m-6-8l-4.553 2.276a2 2 0 000 3.448L9 18m6-8v8m-6-8v8"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Lead generation</h3>
            <p className="text-gray-400">
              Scalable, affordable outbound & marketing systems to grow your
              company on autopilot.
            </p>
          </div>
        </div>

        {/* Service 2 */}
        <div className="flex space-x-4">
          <div className="bg-gray-800 w-12 h-12 flex items-center justify-center rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="teal"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 14l-4-4m0 0l4-4m-4 4h16"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold">AI service fulfillment</h3>
            <p className="text-gray-400">
              AI that automates key steps in your fulfillment process to reduce
              payroll.
            </p>
          </div>
        </div>

        {/* Service 3 */}
        <div className="flex space-x-4">
          <div className="bg-gray-800 w-12 h-12 flex items-center justify-center rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="teal"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 7h16M4 12h8m-8 5h16"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Project management</h3>
            <p className="text-gray-400">
              Bespoke project management systems used by 7 to 8-figure agencies
              & SaaS companies.
            </p>
          </div>
        </div>

        {/* Service 4 */}
        <div className="flex space-x-4">
          <div className="bg-gray-800 w-12 h-12 flex items-center justify-center rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="teal"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Hiring systems</h3>
            <p className="text-gray-400">
              Automated processes that source, contact, and evaluate candidates
              for you.
            </p>
          </div>
        </div>

        {/* Service 5 */}
        <div className="flex space-x-4">
          <div className="bg-gray-800 w-12 h-12 flex items-center justify-center rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="teal"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 11V5a2 2 0 114 0v6m-2 4a4 4 0 110-8 4 4 0 110 8z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold">CRM buildouts</h3>
            <p className="text-gray-400">
              Sales systems to track, iterate, and scale growth just like an
              8-figure company.
            </p>
          </div>
        </div>

        {/* Service 6 */}
        <div className="flex space-x-4">
          <div className="bg-gray-800 w-12 h-12 flex items-center justify-center rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="teal"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 10h11M9 21V3m11 6h-6m6 8h-6"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold">SOPs & consultation</h3>
            <p className="text-gray-400">
              We'll help clarify your offer, show you what other companies are
              doing, and build you a library of SOPs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OtherServices;

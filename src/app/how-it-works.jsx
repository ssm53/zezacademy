"use client";

const HowItWorks = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-16 relative">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold mb-12">
          Here's how it works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Steps */}
          <div>
            {/* Step 1 */}
            <div className="flex items-start space-x-4 mb-8">
              <div className="flex-shrink-0">
                <div className="bg-teal-400 text-black w-10 h-10 flex items-center justify-center rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m7 6a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold uppercase">Step 1</h3>
                <h4 className="text-xl font-bold">Onboarding</h4>
                <p className="text-gray-400 mt-2">
                  Onboarding takes just 30 minutes and it's the only mandatory
                  call in our service. We can set one up as soon as tomorrow.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start space-x-4 mb-8">
              <div className="flex-shrink-0">
                <div className="bg-teal-400 text-black w-10 h-10 flex items-center justify-center rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h8m-8 6h16"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold uppercase">Step 2</h3>
                <h4 className="text-xl font-bold">Add projects</h4>
                <p className="text-gray-400 mt-2">
                  We use a simple, self-directed ClickUp board to manage work.
                  You can add projects, leave comments, and view progress—or let
                  us add tasks for you.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="bg-teal-400 text-black w-10 h-10 flex items-center justify-center rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16h6m2 4H7a2 2 0 01-2-2V7a2 2 0 012-2h10a2 2 0 012 2v11a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold uppercase">Step 3</h3>
                <h4 className="text-xl font-bold">Weekly consultations</h4>
                <p className="text-gray-400 mt-2">
                  Ops is an ongoing process. We provide (optional) weekly
                  45-minute consultations for brainstorming & discussion.
                </p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/your-background-image.jpg"
              alt="Working on a laptop"
              className="rounded-lg shadow-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

"use client";

const B2BDreamClient = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-16">
      {/* Header Section */}
      <div className="text-center md:text-left max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold">
          We connect you with your dream clients.
        </h2>
        <p className="mt-4 text-gray-400 text-lg">
          We win you the deals; your sales team just takes the sales calls—a lot
          of them.
        </p>
      </div>

      {/* Image Section */}
      {/* <div className="mt-12 max-w-6xl mx-auto">
        <img
          src="/images/inbox-screenshot.jpg"
          alt="Email Inbox"
          className="rounded-lg shadow-lg mx-auto"
        />
      </div> */}

      {/* Benefits Section */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Pain-Focused Offer Refinement */}
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-teal-400">
            Pain-focused offer refinement
          </h3>
          <p className="text-gray-400 mt-4">
            We build your offer using industry-specific language and tone that
            resonate with your prospects' pain points. We then align your offer
            to address these pain points directly, ensuring your investment
            drives real revenue growth and tangible returns. No fluff.
          </p>
        </div>

        {/* Targeted Leads with Real Interest */}
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-teal-400">
            Targeted leads with real interest
          </h3>
          <p className="text-gray-400 mt-4">
            We fill your pipeline with leads that are actually interested in
            your service/product. We use "pain sniffing" to identify real
            prospect pains and then reach out to offer specific solutions for
            their specific problem.
          </p>
        </div>

        {/* Streamlined Sales Process */}
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-teal-400">
            Streamlined sales process
          </h3>
          <p className="text-gray-400 mt-4">
            Our team handles the "boring stuff" of systematic sales. As meetings
            begin to flow in, we'll help you refine your offer. We also give you
            access to a personalized board that auto-populates with
            "meeting-ready" prospects along with instant notifications to your
            Slack to minimize response time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default B2BDreamClient;

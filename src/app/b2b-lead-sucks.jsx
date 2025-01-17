"use client";

const B2BLeadSucks = () => {
  return (
    <section className="bg-black text-white px-6 py-16 md:px-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
          Why most lead gen agencies <span className="italic">suck</span>
        </h2>

        {/* Content */}
        <div className="mt-6 text-gray-400 space-y-6 md:space-y-8">
          <p className="text-lg md:text-xl">
            99% of agencies rely on broad targeting, using "persona" or "spray
            and pray" techniques. But here’s the problem today:
          </p>
          <p className="text-lg md:text-xl font-bold text-white">
            Buyers are overwhelmed with cold sales emails. Their inboxes are
            flooded with irrelevant junk.
          </p>
          <p className="text-lg md:text-xl">
            The idea is simple, yet most don’t implement it:{" "}
            <span className="font-bold text-white">
              target prospects based on the specific business pains you can
              solve, rather than just their job title and company.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default B2BLeadSucks;

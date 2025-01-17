"use client";

const B2BIngredients = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-8">
          Here are the ingredients that make up our system:
        </h2>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Column */}
          <div>
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl font-semibold">
                1. We use AI carefully, to fill in the blanks.
              </h3>
              <p className="text-gray-400 mt-2">
                AI is terrible at writing entire emails, and people can easily
                detect when it’s used. But, AI is great at writing
                tightly-constrained variables. We place these variables inside
                thoughtful templates written by humans, ensuring that each email
                feels personal and unique.
              </p>
            </div>
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl font-semibold">
                2. We target by pain, not persona.
              </h3>
              <p className="text-gray-400 mt-2">
                We’ll scour the internet to find buyers that actually have the
                pain your product solves (ex. open job roles, customer reviews,
                company news, job changes, and more). Then, we reach out to them
                with our aligned offer.
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-semibold">
                3. We give you a single control center for &gt;75 inboxes
              </h3>
              <p className="text-gray-400 mt-2">
                Gone are the volume bottlenecks of 1 SDR = 1 inbox. When you
                work with us, you send at whatever scale you’d like to send at.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex justify-center items-center">
            <img
              src="/images/phone-photo.jpg"
              alt="Email Example on Phone"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default B2BIngredients;

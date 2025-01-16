"use client";

const IntroCall = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-16 text-center">
      <div className="max-w-3xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold">
          Get started today with a <br />
          <span className="text-teal-400">30min intro call</span>
        </h2>

        {/* Description */}
        <p className="mt-4 text-gray-400 text-lg">
          A no-strings-attached meet and greet + consultation with Shaun{" "}
          <span role="img" aria-label="wave">
            👋
          </span>
          . Book your call now.
        </p>

        {/* Button */}
        <div className="mt-8">
          <button
            className="bg-gradient-to-r from-teal-400 to-blue-600 py-3 px-6 rounded-full text-white text-lg font-medium shadow-md hover:shadow-lg transition"
            onClick={() =>
              window.open(
                "https://calendly.com/shaun-cappyautomations/30min",
                "_blank"
              )
            }
          >
            Book Intro Call →
          </button>
        </div>

        {/* Footer Note */}
        {/* <p className="mt-4 text-sm text-gray-500">No credit card required.</p> */}
      </div>
    </section>
  );
};

export default IntroCall;

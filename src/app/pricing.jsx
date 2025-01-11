"use client";

const Pricing = () => {
  return (
    <section id="pricing" className="bg-black text-white py-16 px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold">Pricing</h2>
        <p className="mt-4 text-gray-400 text-lg">
          Transparent pricing that aligns our success with yours. No hidden
          fees, just clear and simple terms.
        </p>

        {/* Pricing Details */}
        <div className="mt-12 space-y-8">
          {/* Set-Up Fee */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold">Initial Set-Up Fee</h3>
            <p className="mt-4 text-gray-400">
              Our set-up fee ranges between{" "}
              <span className="text-teal-400">RM3000 - RM5000</span> depending
              on the complexity of your system. We also offer{" "}
              <span className="text-teal-400">installment plans</span> to make
              it easier for you.
            </p>
          </div>

          {/* Pay Per Lead */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold">Pay Per Lead</h3>
            <p className="mt-4 text-gray-400">
              With our pay-per-lead model, we only succeed when you do. This
              ensures our goals align perfectly as we benefit only if you
              benefit.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12">
          <p className="text-gray-400">
            Want a customized pricing plan for your business? Let’s discuss.
          </p>
          <button
            className="bg-gradient-to-r from-teal-400 to-blue-600 py-3 px-6 rounded-full text-white text-lg font-medium shadow-md hover:shadow-lg transition mt-4"
            onClick={() => window.open("https://wa.me/60123397028", "_blank")}
          >
            Chat On Whatsapp →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

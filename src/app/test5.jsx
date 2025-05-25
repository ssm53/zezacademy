"use client";

const reviews = [
  {
    name: "Kajen Krish, Irregular Effect",
    text: "Shaun was brilliant in doing our marketing strategy. I go on and on, but the reutrn on marketing was x40",
  },
  {
    name: "Jagnesh, Jagnesh J Legal Chambers",
    text: "Shaun got more clients. have systems in place to accept mroe leads before running your campaigns with shaun.",
  },
  {
    name: "Dr Uma, Poliklinik Utama PD",
    text: "Hi Shaun, firstly thank you for doing this for us. You have given us a very comprehensive platform to boost our business. The automated review system and website has improved our patient load and has helped patients to choose our clinic. You attended to our requests and questions very accurately. 💪🏽💪🏽💪🏽",
  },
  {
    name: "Dr Je, Klinik Menggatal",
    text: "5 stars to Shaun for assisting Klinik Menggatal in automating our sales and marketing efforts. Shaun has provided us with heaps of information on how to market our clinic. Our clinic position has now moved up to the second rank with more Google reviews and patients starting to increase. We are immensely delighted with Shaun's help and would highly recommend other clinics to use his service. 💯🔥👍🏻⭐️",
  },
  {
    name: "Dr Suresh, Klinik Keluarga Desa",
    text: "With his automated system, Shaun drove more customers for my practice. 100% would recommend it to other founders.",
  },
  {
    name: "Dr Aillil",
    text: "Shaun is good and cares about your results. Definitely recommend working with him for software and sales automation.",
  },
];

const ReviewsTest = () => {
  return (
    <section className="bg-[#0f0f2d] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-pink-500 mb-4">What Clients Are Saying</h2>
        <p className="text-lg text-white mb-12">
          Real words from real clients we’ve helped scale with automations and growth systems.
        </p>

        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white text-black p-6 rounded-xl shadow-lg flex flex-col justify-between"
            >
              <p className="text-base mb-4 leading-relaxed">“{review.text}”</p>
              <p className="text-sm font-semibold text-right text-pink-500">– {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsTest;

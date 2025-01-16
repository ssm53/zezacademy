"use client";

const testimonials = [
  {
    name: "Kajeen Krish",
    position: "Founder",
    company: "Wonder Spark Media",
    review:
      "Shaun knows his stuff. Got me actual leads that fit my criteria and I was able to close last month... best part, I did not have to do anything.",
  },
  // {
  //   name: "Yanzer Lee",
  //   position: "CEO & Founder",
  //   company: "Fireworks Solutions",
  //   review:
  //     "Shaun helped me with my sales and project management. Would highly recommend Shaun to other tech agencies to get more leads and manage projects better",
  // },
  {
    name: "Dr Je",
    position: "Founder",
    company: "Klinik Menggatal",
    review:
      "5 stars to Shaun for assisting Klinik Menggatal in automating our sales and marketing eforts. Shaun has provided us with heaps of information on how to market our clinic. Our clinic position has now went up to second rank with more google reviews and patients coming are starting to increase. We are immensely delighted with Shaun's help and would highly recommend other clinics to use his service. He is also friendly and easy to talk to which made us feel at ease during discussions. 💯🔥👍🏻⭐️",
  },
  {
    name: "Dr Uma",
    position: "Founder",
    company: "Poliklinik Utama PD",
    review:
      "Hi Shaun, firstly thank you for doing this for us. You have given us a very comprehensive platform to boost our business. The automated review system and website has improved our patient load, and has helped patients to choose our clinic. You were very patient in explaining to us about all the tech stuffs in a very understandable manner. We came to you with our problems and you came up with this simple solution in no time. You attended to our requests and questions very accurately. So, yes I would definitely recommend others to try out your service for their practice 💪🏽💪🏽💪🏽",
  },
  {
    name: "Datuk Dr James Jeremiah",
    position: "Founder",
    company: "Permai Polyclinics",
    review:
      "With his software, shaun improved our marketing efforts for ALL our clinics! 37 of them. Brilliant job and is on the ball from the start.",
  },
  {
    name: "Dr Suresh",
    position: "Founder",
    company: "Klinik Keluarag Desa",
    review:
      "With his automated system, Shaun drove more customers for my practice. 100% would recommend to other founders.",
  },
  {
    name: "Dr Aillil",
    position: "Founder",
    company: "Poliklinik Utama PD",
    review:
      "Shaun is good and cares about your results. Definitely recommend to work with him for software and sales automation.",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="bg-black text-white py-16 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold text-center">
          What our clients say
        </h2>
        <p className="mt-4 text-gray-400 text-lg text-center">
          Hear from the people whose businesses have been transformed by our
          services.
        </p>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col"
            >
              {/* Review Text */}
              <p className="text-gray-400 text-lg italic mb-4">
                "{testimonial.review}"
              </p>

              {/* Person Details */}
              <div className="mt-auto">
                <h4 className="text-xl font-semibold">{testimonial.name}</h4>
                <p className="text-gray-500">
                  {testimonial.position}, {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

// "use client";

// const testimonials = [
//   {
//     name: "Kajeen Krish",
//     position: "Founder",
//     company: "Wonder Spark Media",
//     review:
//       "Shaun knows his stuff. Got me actual leads that fit my criteria and I was able to close last month... best part, I did not have to do anything.",
//   },
//   // {
//   //   name: "Yanzer Lee",
//   //   position: "CEO & Founder",
//   //   company: "Fireworks Solutions",
//   //   review:
//   //     "Shaun helped me with my sales and project management. Would highly recommend Shaun to other tech agencies to get more leads and manage projects better",
//   // },
//   {
//     name: "Dr Je",
//     position: "Founder",
//     company: "Klinik Menggatal",
//     review:
//       "5 stars to Shaun for assisting Klinik Menggatal in automating our sales and marketing eforts. Shaun has provided us with heaps of information on how to market our clinic. Our clinic position has now went up to second rank with more google reviews and patients coming are starting to increase. We are immensely delighted with Shaun's help and would highly recommend other clinics to use his service. He is also friendly and easy to talk to which made us feel at ease during discussions. 💯🔥👍🏻⭐️",
//   },
//   {
//     name: "Dr Uma",
//     position: "Founder",
//     company: "Poliklinik Utama PD",
//     review:
//       "Hi Shaun, firstly thank you for doing this for us. You have given us a very comprehensive platform to boost our business. The automated review system and website has improved our patient load, and has helped patients to choose our clinic. You were very patient in explaining to us about all the tech stuffs in a very understandable manner. We came to you with our problems and you came up with this simple solution in no time. You attended to our requests and questions very accurately. So, yes I would definitely recommend others to try out your service for their practice 💪🏽💪🏽💪🏽",
//   },
//   {
//     name: "Datuk Dr James Jeremiah",
//     position: "Founder",
//     company: "Permai Polyclinics",
//     review:
//       "With his software, shaun improved our marketing efforts for ALL our clinics! 37 of them. Brilliant job and is on the ball from the start.",
//   },
//   {
//     name: "Dr Suresh",
//     position: "Founder",
//     company: "Klinik Keluarag Desa",
//     review:
//       "With his automated system, Shaun drove more customers for my practice. 100% would recommend to other founders.",
//   },
//   {
//     name: "Dr Aillil",
//     position: "Founder",
//     company: "Poliklinik Utama PD",
//     review:
//       "Shaun is good and cares about your results. Definitely recommend to work with him for software and sales automation.",
//   },
// ];

// const Testimonials = () => {
//   return (
//     <section
//       id="testimonials"
//       className="bg-black text-white py-16 px-6 md:px-16"
//     >
//       <div className="max-w-6xl mx-auto">
//         {/* Title */}
//         <h2 className="text-3xl md:text-5xl font-bold text-center">
//           What our clients say
//         </h2>
//         <p className="mt-4 text-gray-400 text-lg text-center">
//           Hear from the people whose businesses have been transformed by our
//           services.
//         </p>

//         {/* Testimonials Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
//           {testimonials.map((testimonial, index) => (
//             <div
//               key={index}
//               className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col"
//             >
//               {/* Review Text */}
//               <p className="text-gray-400 text-lg italic mb-4">
//                 "{testimonial.review}"
//               </p>

//               {/* Person Details */}
//               <div className="mt-auto">
//                 <h4 className="text-xl font-semibold">{testimonial.name}</h4>
//                 <p className="text-gray-500">
//                   {testimonial.position}, {testimonial.company}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;

"use client";

import { useState } from "react";

const testimonials = [
  // {
  //   name: "Kajeen Krish",
  //   position: "Founder",
  //   company: "Wonder Spark Media",
  //   review:
  //     "Shaun knows his stuff. Got me actual leads that fit my criteria and I was able to close last month... best part, I did not have to do anything.",
  // },
  {
    name: "Dr Uma",
    position: "Founder",
    company: "Poliklinik Utama PD",
    review:
      "Hi Shaun, firstly thank you for doing this for us. You have given us a very comprehensive platform to boost our business. The automated review system and website has improved our patient load and has helped patients to choose our clinic. You attended to our requests and questions very accurately. 💪🏽💪🏽💪🏽",
  },
  {
    name: "Dr Je",
    position: "Founder",
    company: "Klinik Menggatal",
    review:
      "5 stars to Shaun for assisting Klinik Menggatal in automating our sales and marketing efforts. Shaun has provided us with heaps of information on how to market our clinic. Our clinic position has now moved up to the second rank with more Google reviews and patients starting to increase. We are immensely delighted with Shaun's help and would highly recommend other clinics to use his service. 💯🔥👍🏻⭐️",
  },

  // {
  //   name: "Datuk Dr James Jeremiah",
  //   position: "Founder",
  //   company: "Permai Polyclinics",
  //   review:
  //     "With his software, Shaun improved our marketing efforts for ALL our clinics! 37 of them. Brilliant job and is on the ball from the start.",
  // },
  {
    name: "Dr Suresh",
    position: "Founder",
    company: "Klinik Keluarga Desa",
    review:
      "With his automated system, Shaun drove more customers for my practice. 100% would recommend it to other founders.",
  },
  {
    name: "Dr Aillil",
    position: "Founder",
    company: "Poliklinik Utama PD",
    review:
      "Shaun is good and cares about your results. Definitely recommend working with him for software and sales automation.",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section
      id="testimonials"
      className="bg-black text-white py-16 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold">What our clients say</h2>
        <p className="mt-4 text-gray-400 text-lg">
          Hear from the people whose businesses have been transformed by our
          services.
        </p>

        {/* Carousel */}
        <div className="relative mt-12">
          {/* Testimonial Card */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col mx-auto max-w-xl">
            {/* Review Text */}
            <p className="text-gray-400 text-lg italic mb-4">
              "{testimonials[currentIndex].review}"
            </p>
            {/* Person Details */}
            <div className="mt-auto">
              <h4 className="text-xl font-semibold">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-gray-500">
                {testimonials[currentIndex].position},{" "}
                {testimonials[currentIndex].company}
              </p>
            </div>
          </div>

          {/* Arrows */}
          <button
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-teal-400 hover:bg-teal-500 text-black p-3 rounded-full shadow-md"
            onClick={handlePrevious}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-teal-400 hover:bg-teal-500 text-black p-3 rounded-full shadow-md"
            onClick={handleNext}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

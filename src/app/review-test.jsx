"use client";

const reviews = [
  {
    name: "Kajen Krish, Irregular Effect",
    text: "Shaun was very smart in developing our marketing strategies... had a return of x40! super specific... and works cause its very tailored. very happy working with shaun, and would highly recommend",
  },
  // {
  //   name: "Jagnesh, Jagnesh J Legal Chambers",
  //   text: "I got more clients. Previosuly, I relied on word of mouth or going to courts. cheers shaun!",
  // },
   {
    name: "Dr Suresh, Klinik Keluarga Desa",
    text: "Shaun made our clinic more known publicly and attracted more patients. 100% would recommend it to other traditional business owners.",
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
    name: "Dr Ramesh, Klinik Keluarga Desa",
    text: "We purely relied on word of mouth, like all other doctors do. Wasn't aware that there were other methods of getting more patients. ",
  },
  {
    name: "Dr Aillil",
    text: "Shaun is good and cares about your results. Definitely recommend working with him for sales & marketing.",
  },
];

const ReviewsTest = () => {
  return (
    <section className="bg-[#0f0f2d] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-pink-500 mb-4">Our Previous Clients</h2>
        {/* <p className="text-lg text-white mb-12">
            We grew private medical clinics — now we’re doing the same for Australian migration firms.
        </p> */}
          <p className="text-lg text-white mb-12">
            We grew private medical clinics — now we’re doing the same for B2B firms.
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

// // ReviewsTest.jsx
// const ReviewsTest = () => {
//   return (
//     <section className="bg-[#050a30] text-white py-20 px-6">
//       <div className="max-w-6xl mx-auto text-center">
//         <h2 className="text-4xl font-bold text-[#7ec8e3] mb-4">Some Words From Previous Clients</h2>
//         <p className="text-lg text-white mb-12">
//           Real words from real clients we’ve helped scale with marketing and growth systems.
//         </p>

//         <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//           {reviews.map((review, index) => (
//             <div
//               key={index}
//               className="bg-[#000c66] text-white p-6 rounded-xl shadow-lg flex flex-col justify-between"
//             >
//               <p className="text-base mb-4 leading-relaxed">“{review.text}”</p>
//               <p className="text-sm font-semibold text-right text-[#7ec8e3]">– {review.name}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ReviewsTest;

// after accenture
"use client";

const plans = [
  {
    name: "GET MORE CONSULTS",
    price: "USD $2000/month",
    features: [
      "FB & Insta Ads done-for-you",
      "Google Ads done-for-you",
      "Sales Automations",
      "Marketing Automations",
      "Ads design & video editing",
      "Ads Copywriting",
      "We build your sales-page",
      "We'll manage your ads",
      "Leads conversion tracking",
    ],
    button: "Book a call",
  },
];

const PricingPlans = () => {
  return (
    <section className="bg-[#050a30] text-white px-6 py-20 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Our Plan
        </h2>

        <div className="flex justify-center">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-white text-black rounded-xl p-8 shadow-lg flex flex-col justify-between w-full max-w-md"
            >
              <div>
                {/* <h4 className="text-pink-500 font-bold text-lg uppercase mb-2">
                  {plan.name}
                </h4> */}
                <p className="text-3xl font-bold mb-6 text-pink-500">{plan.price}</p>
                <ul className="text-left space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-pink-500 text-xl font-bold">✔</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button className="bg-pink-500 hover:bg-[#000c66] text-white py-3 mt-auto rounded-lg font-semibold transition">
                {plan.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;



// // before accenture
// "use client";

// const plans = [
//   {
//     name: "GET MORE CONSULTS",
//     price: "AUD $1500/month",
//     features: [
//       "FB & Insta Ads done-for-you",
//       "Google Ads done-for-you",
//       "Skilled Worker Finder",
//       "Ads design & video editing",
//       "Ads Copywriting",
//       "We build your sales-page",
//       "We'll manage your ads",
//       "Leads conversion tracking",
//     ],
//     button: "Book a call",
//   },
// ];

// const PricingPlans = () => {
//   return (
//     <section className="bg-[#050a30] text-white px-6 py-20 text-center">
//       <div className="max-w-4xl mx-auto">
//         <h2 className="text-3xl md:text-4xl font-bold mb-12">
//           Our Plan
//         </h2>

//         <div className="flex justify-center">
//           {plans.map((plan, index) => (
//             <div
//               key={index}
//               className="bg-white text-black rounded-xl p-8 shadow-lg flex flex-col justify-between w-full max-w-md"
//             >
//               <div>
//                 {/* <h4 className="text-pink-500 font-bold text-lg uppercase mb-2">
//                   {plan.name}
//                 </h4> */}
//                 <p className="text-3xl font-bold mb-6 text-pink-500">{plan.price}</p>
//                 <ul className="text-left space-y-3 mb-8">
//                   {plan.features.map((feature, idx) => (
//                     <li key={idx} className="flex items-start gap-2">
//                       <span className="text-pink-500 text-xl font-bold">✔</span>
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//               <button className="bg-pink-500 hover:bg-[#000c66] text-white py-3 mt-auto rounded-lg font-semibold transition">
//                 {plan.button}
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PricingPlans;

// "use client";

// // const plans = [
// //   {
// //     name: "90 DAY GROWTH PLAN",
// //     price: "$1,500 One-Time (100% Money-Back Guarantee)",
// //     features: [
// //       "Lead gen ads done-for-you",
// //       "Ad design + copywriting",
// //       "Custom landing page",
// //       "We manage your ads",
// //       "Skilled Migration Finder",
// //       "SEO friendly trendy blogs",,
// //     ],
// //     button: "CHOOSE GROWTH",
// //   },
// //   {
// //     name: "SCALE PLAN",
// //     price: "$3000/month",
// //     features: [
// //       "Everything in Growth",
// //       "Google Ads",
// //       "SEO Automated",
// //       "Partnerships",
// //       "Referrals",
// //       "AI Automations on sales processes"

// //     ],
// //     button: "CHOOSE SCALE",
// //   },
// //   {
// //     name: "ENTERPRISE SYSTEM",
// //     price: "$5,000 One-Time",
// //     features: [
// //       "We clone our system into your agency",
// //       "Custom infra, SOPs, and automation flows",
// //       "Team setup, dashboards, internal ops",
// //       "Includes 90 days of consulting & management",
// //     ],
// //     button: "CHOOSE ENTERPRISE",
// //   },
// // ];

// const plans = [
//   {
//     name: "2 MONTH FREE-TRIAL (2 SPOTS)",
//     price: "FREE",
//     features: [
//       "FB & Insta Ads done-for-you",
//       "Google Ads done-for-you",
//       "Subclass 189 & 190 AI Linkedin Outreach (NEW)",
//       "Ads design & video editing",
//       "Ads Copywriting",
//       "We build your sales-page",
//       "We'll manage your ads",
//       "Leads conversion tracking",
//     ],
//     button: "CHOOSE FREE-TRIAL",
//   },
//   {
//     name: "GROWTH PLAN",
//     price: "$4,000/month",
//     features: [
//       "Everything in free-trial",
//       "Google Ads done-for-you",
//       "SEO optimisation",
//       "Whatsapp Automations",
//       "Email Automations",
//       "We build you a weekly newsletter",
//       "We write weekly blogs for you",
//     ],
//     button: "CHOOSE GROWTH",
//   },
//   // {
//   //   name: "ENTERPRISE SYSTEM",
//   //   price: "$5,000 One-Time",
//   //   features: [
//   //     "Custom implementation of our complete system inside your agency",
//   //     "Internal SOPs, automation pipelines & infrastructure build-out",
//   //     "Team onboarding, training, and tech integration",
//   //     "Includes 90 days of personalized consulting & performance management",
//   //   ],
//   //   button: "CHOOSE ENTERPRISE",
//   // },
// ];

// const PricingPlans = () => {
//   return (
//     <section className="bg-[#050a30] text-white px-6 py-20 text-center">
//       <div className="max-w-6xl mx-auto">
//         {/* <h3 className="text-pink-400 uppercase tracking-wide font-semibold text-sm mb-2">
//           Choose Your Plan
//         </h3> */}
//         <h2 className="text-3xl md:text-4xl font-bold mb-12">
//           Our Plans
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 place-items-center">
//           {plans.map((plan, index) => (
//             <div
//               key={index}
//               className="bg-white text-black rounded-xl p-8 shadow-lg flex flex-col justify-between w-full max-w-md"
//             >
//               <div>
//                 <h4 className="text-pink-400 font-bold text-lg uppercase mb-2">
//                   {plan.name}
//                 </h4>
//                 <p className="text-3xl font-bold mb-6">{plan.price}</p>
//                 <ul className="text-left space-y-3 mb-8">
//                   {plan.features.map((feature, idx) => (
//                     <li key={idx} className="flex items-start gap-2">
//                       <span className="text-pink-400 text-xl font-bold">✔</span>
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//               <button className="bg-pink-400 hover:bg-[#000c66] text-white py-3 mt-auto rounded-lg font-semibold transition">
//                 {plan.button}
//               </button>
//               {/* <div className="mt-4 flex justify-center opacity-80">
//                 <img
//                   src="/images/img4.webp"
//                   alt="Accepted payment methods"
//                   className="h-5 md:h-6 w-auto"
//                 />
//               </div> */}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PricingPlans;

"use client";

const plans = [
  {
    name: "GET MORE CONSULTS",
    price: "AUD $1500/month",
    features: [
      "FB & Insta Ads done-for-you",
      "Google Ads done-for-you",
      "Subclass 189 & 190 AI Linkedin Outreach (NEW)",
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

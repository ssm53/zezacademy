"use client";

// const plans = [
//   {
//     name: "90 DAY GROWTH PLAN",
//     price: "$1,500 One-Time (100% Money-Back Guarantee)",
//     features: [
//       "Lead gen ads done-for-you",
//       "Ad design + copywriting",
//       "Custom landing page",
//       "We manage your ads",
//       "Skilled Migration Finder",
//       "SEO friendly trendy blogs",,
//     ],
//     button: "CHOOSE GROWTH",
//   },
//   {
//     name: "SCALE PLAN",
//     price: "$3000/month",
//     features: [
//       "Everything in Growth",
//       "Google Ads",
//       "SEO Automated",
//       "Partnerships",
//       "Referrals",
//       "AI Automations on sales processes"

//     ],
//     button: "CHOOSE SCALE",
//   },
//   {
//     name: "ENTERPRISE SYSTEM",
//     price: "$5,000 One-Time",
//     features: [
//       "We clone our system into your agency",
//       "Custom infra, SOPs, and automation flows",
//       "Team setup, dashboards, internal ops",
//       "Includes 90 days of consulting & management",
//     ],
//     button: "CHOOSE ENTERPRISE",
//   },
// ];

const plans = [
  {
    name: "90 DAY GROWTH PLAN",
    price: "$1,500 One-Time – 100% Money-Back Guarantee",
    features: [
      "Skilled Migration Finder tool included",
      "Done-for-you lead generation via Facebook & Instagram ads",
      "High-converting ad creatives & copy tailored to your niche",
      "Custom landing page built for skilled visa conversion",
      "Fully managed campaign setup and optimization",
      "SEO-optimized blog content written for Google rankings",
    ],
    button: "CHOOSE 90 DAY GROWTH",
  },
  {
    name: "SCALE PLAN",
    price: "$3,000/month",
    features: [
      "Everything in the Growth Plan",
      "Google Ads campaigns with live call tracking",
      "SEO strategy & automation (auto-generated content + backlinks)",
      "Strategic partnership development & referral workflows",
      "AI automations for sales follow-ups and qualification",
    ],
    button: "CHOOSE SCALE",
  },
  {
    name: "ENTERPRISE SYSTEM",
    price: "$5,000 One-Time",
    features: [
      "Custom implementation of our complete system inside your agency",
      "Internal SOPs, automation pipelines & infrastructure build-out",
      "Team onboarding, training, and tech integration",
      "Includes 90 days of personalized consulting & performance management",
    ],
    button: "CHOOSE ENTERPRISE",
  },
];

const PricingPlans = () => {
  return (
    <section className="bg-[#0f0f2d] text-white px-6 py-20 text-center">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-pink-500 uppercase tracking-wide font-semibold text-sm mb-2">
          Choose Your Plan
        </h3>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Select A Plan That Matches Your Agency’s Stage
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className="bg-white text-black rounded-xl p-8 shadow-lg flex flex-col justify-between">
              <div>
                <h4 className="text-pink-600 font-bold text-lg uppercase mb-2">
                  {plan.name}
                </h4>
                <p className="text-3xl font-bold mb-6">{plan.price}</p>
                <ul className="text-left space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-pink-500 text-xl font-bold">✔</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button className="bg-pink-500 text-white py-3 mt-auto rounded-lg font-semibold hover:opacity-90 transition">
                {plan.button}
              </button>
              {/* <div className="mt-4 flex justify-center gap-2 opacity-80">
                <img src="/images/img4.webp" alt="visa" className="w-8 h-5" />
                {/* <img src="/images/img5.webp" alt="mastercard" className="w-8 h-5" />
                <img src="/images/img6.webp" alt="amex" className="w-8 h-5" />
                <img src="/images/img7.webp" alt="discover" className="w-8 h-5" /> */}
              {/* </div>  */}
              <div className="mt-4 flex justify-center opacity-80">
  <img
    src="/images/img4.webp"
    alt="Accepted payment methods"
    className="h-5 md:h-6 w-auto"
  />
</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;

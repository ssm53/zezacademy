// "use client";

// const FurtherPoints = () => {
//   // Smooth Scroll Handler
//   const handleScroll = (id) => {
//     const section = document.getElementById(id);
//     if (section) {
//       section.scrollIntoView({ behavior: "smooth" });
//     }
//   };
//   return (
//     <section
//       id="our-automations"
//       className="bg-black text-white py-16 px-6 md:px-16"
//     >
//       <div className="max-w-6xl mx-auto text-center">
//         {/* Tagline */}
//         <div className="flex justify-center">
//           <span className="text-sm uppercase tracking-wider text-teal-400 bg-gray-800 px-4 py-1 rounded-full">
//             Work smarter, not harder
//           </span>
//         </div>

//         {/* Title and Description */}
//         <h2 className="text-3xl md:text-5xl font-bold mt-4">Our Automations</h2>
//         <p className="mt-4 text-gray-400 text-lg max-w-3xl mx-auto">
//           These solutions are fully automated, giving you more time to focus on
//           growth.
//         </p>
//       </div>

//       {/* Points Section */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
//         {/* Point 1 */}
//         <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
//           <div className="flex items-center space-x-3">
//             <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
//               1
//             </span>
//             <h3 className="text-xl font-semibold">
//               Automated Sales Outreach & Lead Generation
//             </h3>
//           </div>
//           <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
//             <li>Guaranteed monthly meetings with qualified leads.</li>
//             <li>Your team just needs to take sales call, lots of them.</li>
//             <li>
//               Performs the work of 3 sales representatives (can send over 40,000
//               emails per year).
//             </li>
//             <li>
//               Sources and pre-qualifies leads to match your ideal client
//               profile.
//             </li>
//             <li>
//               Creates personalized, AI-powered email campaigns that convert.
//             </li>
//             <li>
//               Targets high-budget international clients without additional costs
//               to you.
//             </li>
//           </ul>
//           <div className="mt-6 text-center">
//             <button
//               onClick={() => handleScroll("comparison-table")}
//               className="bg-teal-400 text-black font-semibold py-2 px-4 rounded-lg hover:bg-teal-500 transition-all duration-200"
//             >
//               See More
//             </button>
//           </div>
//         </div>

//         {/* Point 2 */}
//         <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
//           <div className="flex items-center space-x-3">
//             <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
//               2
//             </span>
//             <h3 className="text-xl font-semibold">
//               Instant Whatsapp Lead Engagement
//             </h3>
//           </div>
//           <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
//             <li>
//               Automatically sends a WhatsApp message to new leads as soon as
//               they're added to Google Sheets.
//             </li>
//             <li>
//               Engages with leads in a conversational, human-like manner to
//               answer questions about your product or service.
//             </li>
//             <li>Guides leads seamlessly toward booking a meeting with you.</li>
//           </ul>
//         </div>

//         {/* Point 3 */}
//         <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
//           <div className="flex items-center space-x-3">
//             <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
//               3
//             </span>
//             <h3 className="text-xl font-semibold">
//               Automated Social Media Content Creation
//             </h3>
//           </div>
//           {/* <p className="text-gray-400 mt-3">
//             We use AI to analyse the lead or company on Google/Linkedin and send
//             them a personalised message
//           </p> */}
//           <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
//             <li>
//               Automatically plans, creates, and schedules posts for your social
//               media platforms.
//             </li>
//             <li>
//               Supports Facebook, Instagram, TikTok, LinkedIn, and YouTube.
//             </li>
//             <li>
//               Handles your social media management effortlessly, saving you time
//               and energy.
//             </li>
//           </ul>
//         </div>
//         {/* Point 5 */}
//         <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
//           <div className="flex items-center space-x-3">
//             <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
//               4
//             </span>
//             <h3 className="text-xl font-semibold">
//               Stremlined Onboarding Automation
//             </h3>
//           </div>
//           <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
//             <li>
//               Automates requirement gathering from clients and seamlessly
//               transitions data from the sales team to the product team.
//             </li>
//             <li>
//               Delivers a professional and organized experience, impressing your
//               clients from day one.
//             </li>
//             <li>
//               Tracks onboarding progress and sends timely updates to clients and
//               internal teams.
//             </li>
//           </ul>
//         </div>
//         {/* Point 4 */}
//         <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
//           <div className="flex items-center space-x-3">
//             <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
//               5
//             </span>
//             <h3 className="text-xl font-semibold">
//               Automated Document & Proposal Generation
//             </h3>
//           </div>
//           <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
//             <li>
//               Automatically generates professional documents using your
//               templates from Zoom call recordings or form inputs.
//             </li>
//             <li>
//               Perfect for creating sales proposals, product specifications,
//               employee forms, and more.
//             </li>
//             <li>
//               Generates editable formats like PDFs or Google Docs for easy
//               customization.
//             </li>
//           </ul>
//         </div>

//         {/* Point 6 */}
//         <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
//           <div className="flex items-center space-x-3">
//             <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
//               6
//             </span>
//             <h3 className="text-xl font-semibold">Other automations</h3>
//           </div>
//           <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
//             <li>
//               Streamline and automate any repetitive, time-consuming tasks in
//               your organization.
//             </li>
//             <li>
//               Let’s explore your unique automation needs during a consultation
//               call.
//             </li>
//           </ul>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FurtherPoints;

"use client";

const FurtherPoints = () => {
  // Smooth Scroll Handler
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="our-automations"
      className="bg-black text-white py-16 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Tagline */}
        <div className="flex justify-center">
          <span className="text-sm uppercase tracking-wider text-teal-400 bg-gray-800 px-4 py-1 rounded-full">
            Work smarter, not harder
          </span>
        </div>

        {/* Title and Description */}
        <h2 className="text-3xl md:text-5xl font-bold mt-4">Our Automations</h2>
        <p className="mt-4 text-gray-400 text-lg max-w-3xl mx-auto">
          Fully automated solutions designed to save you time and let you focus
          on scaling your business.
        </p>
      </div>

      {/* Points Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
        {/* Point 1 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <div className="flex items-center space-x-3">
            <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
              1
            </span>
            <h3 className="text-xl font-semibold">
              Automated Sales Outreach & Lead Generation
            </h3>
          </div>
          <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
            <li>Guaranteed monthly meetings with pre-qualified leads.</li>
            <li>Your team only needs to focus on closing sales.</li>
            <li>
              Delivers the output of 3 sales reps, sending over 40,000 emails
              annually.
            </li>
            <li>Sources and qualifies leads tailored to your ideal profile.</li>
            <li>Generates personalized, AI-powered email campaigns.</li>
            <li>
              Expands your reach by targeting international clients at no extra
              cost.
            </li>
          </ul>
          <div className="mt-6 text-center">
            <button
              onClick={() => handleScroll("comparison-table")}
              className="bg-teal-400 text-black font-semibold py-2 px-4 rounded-lg hover:bg-teal-500 transition-all duration-200"
            >
              See More
            </button>
          </div>
        </div>

        {/* Point 2 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <div className="flex items-center space-x-3">
            <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
              2
            </span>
            <h3 className="text-xl font-semibold">
              Instant WhatsApp Lead Engagement
            </h3>
          </div>
          <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
            <li>
              Automatically sends WhatsApp messages to new leads added to Google
              Sheets.
            </li>
            <li>
              Engages leads in a conversational and human-like manner to address
              inquiries.
            </li>
            <li>Seamlessly guides leads to book meetings with you.</li>
          </ul>
        </div>

        {/* Point 3 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <div className="flex items-center space-x-3">
            <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
              3
            </span>
            <h3 className="text-xl font-semibold">
              Automated Social Media Content Creation
            </h3>
          </div>
          <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
            <li>
              Plans, creates, and schedules social media posts automatically.
            </li>
            <li>
              Supports platforms like Facebook, Instagram, LinkedIn, and TikTok.
            </li>
            <li>
              Saves you time by handling social media management effortlessly.
            </li>
          </ul>
        </div>

        {/* Point 4 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <div className="flex items-center space-x-3">
            <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
              4
            </span>
            <h3 className="text-xl font-semibold">
              Streamlined Onboarding Automation
            </h3>
          </div>
          <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
            <li>
              Simplifies client onboarding by automating data collection and
              transitions.
            </li>
            <li>
              Provides a polished experience that leaves a lasting impression on
              clients.
            </li>
            <li>
              Tracks onboarding progress and sends timely updates to all
              stakeholders.
            </li>
          </ul>
        </div>

        {/* Point 5 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <div className="flex items-center space-x-3">
            <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
              5
            </span>
            <h3 className="text-xl font-semibold">
              Automated Document & Proposal Generation
            </h3>
          </div>
          <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
            <li>Generates professional documents using your templates.</li>
            <li>Perfect for proposals, forms, and product specifications.</li>
            <li>Delivers editable formats like PDFs and Google Docs.</li>
          </ul>
        </div>

        {/* Point 6 */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <div className="flex items-center space-x-3">
            <span className="bg-teal-400 text-black font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full">
              6
            </span>
            <h3 className="text-xl font-semibold">
              Tailored Automation Solutions
            </h3>
          </div>
          <ul className="text-gray-400 mt-3 list-disc list-inside space-y-2">
            <li>Customizes automation to fit your unique business needs.</li>
            <li>
              Let’s explore how automation can save you time during a
              consultation call.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FurtherPoints;

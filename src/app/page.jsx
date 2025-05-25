// /* eslint-disable react/no-unescaped-entities */
// // old way
// "use client";

// import Navbar from "./navbar";
// import Hero from "./hero";
// import FurtherPoints from "./further-points";
// import OtherServices from "./other-services";
// import HowItWorks from "./how-it-works";
// import IntroCall from "./intro-call";
// import Testimonials from "./testimonials";
// import ContactUs from "./contact-us";
// import Footer from "./footer";
// import Pricing from "./pricing";
// import FAQ from "./faq";
// import ComparisonTable from "./comparison-table";
// import SalesLetter from "./sales-letter";
// import { useEffect } from "react";
// import "@n8n/chat/style.css";
// import { createChat } from "@n8n/chat";

// export default function Home() {
//   useEffect(() => {
//     createChat({
//       webhookUrl:
//         "https://shaunmenezes.app.n8n.cloud/webhook/4567bedc-c233-40ad-b1c0-e6c024a3e905/chat",
//         initialMessages: [
// 		'Hi, Im Deva! 👋',
// 		'How can I help you migrate to Australia?'
// 	],
//   i18n: {
// 		en: {
// 			title: 'Hi Aussie migration lawyer! 👋 I can do this chatbot for you for free',
// 			subtitle: "Its an AI chatbot that chats like a human, captures leads, and books calls — all on autopilot",
// 			footer: '',
// 			getStarted: 'New Conversation',
// 			inputPlaceholder: 'Type your question..',
// 		},
        
//     }});
//   }, []);
//   return (
//     <div>
//       <Navbar />
//       <Hero />
//       <SalesLetter/>
//       {/* <FurtherPoints /> */}
//       <Testimonials />
//       {/* <ComparisonTable /> */}
//       {/* <Pricing /> */}
//       {/* <OtherServices /> */}
//       {/* <ContactUs /> */}
//       <FAQ />
//       {/* <IntroCall /> */}

//       {/* <Footer /> */}

//       {/* Add more components here */}
//     </div>
//   );
// }

/* eslint-disable react/no-unescaped-entities */
// new way
"use client";


import StickyBanner from "./test1";
import Navbar from "./test2";
import Hero from "./test3";
import Process from "./test4";
import ReviewsTest from "./test5";
import PricingPlans from "./test6";
import { useEffect } from "react";
import "@n8n/chat/style.css";
import { createChat } from "@n8n/chat";
import Footer from "./test7";

export default function Home() {
  useEffect(() => {
    createChat({
      webhookUrl:
        "https://shaunmenezes.app.n8n.cloud/webhook/4567bedc-c233-40ad-b1c0-e6c024a3e905/chat",
        initialMessages: [
		'Hi, Im Deva! 👋',
		'How can I help you migrate to Australia?'
	],
  i18n: {
		en: {
			title: 'Hi Aussie migration lawyer! 👋 I can do this chatbot for you for free',
			subtitle: "Its an AI chatbot that chats like a human, captures leads, and books calls — all on autopilot",
			footer: '',
			getStarted: 'New Conversation',
			inputPlaceholder: 'Type your question..',
		},
        
    }});
  }, []);
  return (
        <div>
      <StickyBanner />
      <Navbar />
      <Hero />
      <Process/>
      <PricingPlans/>
      <ReviewsTest/>
      <Footer/>
    </div>
  );
}


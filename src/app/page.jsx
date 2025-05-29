// /* eslint-disable react/no-unescaped-entities */
"use client";


import StickyBanner from "./sticky-banner";
import Navbar from "./navbar-zez";
import Hero from "./hero-zez";
import Process from "./process";
import ReviewsTest from "./review-test";
import PricingPlans from "./pricing-plans";
import { useEffect } from "react";
import "@n8n/chat/style.css";
import { createChat } from "@n8n/chat";
import Footer from "./footer-zez";

export default function Home() {
  // useEffect(() => {
  //   createChat({
  //     webhookUrl:
  //       "https://shaunmenezes.app.n8n.cloud/webhook/4567bedc-c233-40ad-b1c0-e6c024a3e905/chat",
  //       initialMessages: [
	// 	'Hi, Im Deva! 👋',
	// 	'How can I help you migrate to Australia?'
	// ],
  // i18n: {
	// 	en: {
	// 		title: 'Hi Aussie migration lawyer! 👋 I can do this chatbot for you for free',
	// 		subtitle: "Its an AI chatbot that chats like a human, captures leads, and books calls — all on autopilot",
	// 		footer: '',
	// 		getStarted: 'New Conversation',
	// 		inputPlaceholder: 'Type your question..',
	// 	},
        
  //   }});
  // }, []);
  return (
        <div className="bg-[#050a30] text-white">
      <StickyBanner />
      <Navbar />
      <Hero />
      {/* <Process/> */}
      <PricingPlans/>
      <ReviewsTest/>
      <Footer/>
    </div>
  );
}


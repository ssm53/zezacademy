/* eslint-disable react/no-unescaped-entities */
"use client";

import Navbar from "./navbar";
import Hero from "./hero";
import FurtherPoints from "./further-points";
import OtherServices from "./other-services";
import HowItWorks from "./how-it-works";
import IntroCall from "./intro-call";
import Testimonials from "./testimonials";
import ContactUs from "./contact-us";
import Footer from "./footer";
import Pricing from "./pricing";
import FAQ from "./faq";
import ComparisonTable from "./comparison-table";
import SalesLetter from "./sales-letter";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <SalesLetter/>
      {/* <FurtherPoints /> */}
      <Testimonials />
      {/* <ComparisonTable /> */}
      {/* <Pricing /> */}
      {/* <OtherServices /> */}
      {/* <ContactUs /> */}
      <FAQ />
      {/* <IntroCall /> */}

      {/* <Footer /> */}

      {/* Add more components here */}
    </div>
  );
}

/* eslint-disable react/no-unescaped-entities */
"use client";

import Navbar from "../navbar";
import B2BHero from "../b2b-hero";
import B2BLeadSucks from "../b2b-lead-sucks";
import B2BComparison from "../b2b-comparison";
import B2BDreamClient from "../b2b-dream-client";
import B2BIngredients from "../b2b-ingredients";
import B2BFaq from "../b2b-faq";
import OtherServices from "../other-services";
import HowItWorks from "../how-it-works";
import IntroCall from "../intro-call";
import Testimonials from "../testimonials";
import ContactUs from "../contact-us";
import Footer from "../footer";
import Pricing from "../pricing";
import FAQ from "../faq";
import ComparisonTable from "../comparison-table";

export default function Home() {
  return (
    <div>
      <Navbar />
      <B2BHero />
      <B2BLeadSucks />
      <B2BComparison />
      <B2BDreamClient />
      <B2BIngredients />
      <ComparisonTable />
      <Testimonials />
      <Pricing />
      {/* <OtherServices /> */}
      {/* <ContactUs /> */}
      <B2BFaq />
      <IntroCall />

      <Footer />

      {/* Add more components here */}
    </div>
  );
}

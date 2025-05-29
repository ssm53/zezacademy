"use client"
import StickyBanner from "../sticky-banner";
import Navbar from "../navbar-zez";
import Hero from "../hero-zez";
import Process from "../process";
import ReviewsTest from "../review-test";
import PricingPlans from "../pricing-plans";

export default function Home() {
  return (
    <main>
      <StickyBanner />
      <Navbar />
      <Hero />
      <Process/>
      <ReviewsTest/>
      <PricingPlans/>
    </main>
  );
}
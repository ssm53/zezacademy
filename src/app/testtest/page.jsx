"use client"
import StickyBanner from "../test1";
import Navbar from "../test2";
import Hero from "../test3";
import Process from "../test4";
import ReviewsTest from "../test5";
import PricingPlans from "../test6";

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
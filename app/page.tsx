import Booking from "@/components/Booking";
import Camp from "@/components/Camp";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import GetApp from "@/components/GetApp";
import Guide from "@/components/Guide";
import Hero from "@/components/Hero";
import Packages from "@/components/Packages";
import Policies from "@/components/Policies";
import Pricing from "@/components/Pricing";

export default function Home() {
  return (
    <>
      <Hero />
      <Camp />
      <Packages />
      <Guide />
      <Pricing />
      <Features />
      <GetApp />
      <Policies />
      <Booking />
      <Faq />
    </>
  )
}

import Clinic from "@/components/Clinic";
import Conditions from "@/components/Conditions";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import TrustBar from "@/components/TrustBar";

/** The six sections of the brief, in the brief's order, plus the FAQ the team asked for. */
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <HowItWorks />
      <Conditions />
      <Clinic />
      <Faq />
      <FinalCta />
    </>
  );
}

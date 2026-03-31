import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import Benefits from "@/components/home/Benefits";
import IngredientsPreview from "@/components/home/IngredientsPreview";
import OurStory from "@/components/home/OurStory";
import HowToUse from "@/components/home/HowToUse";
import Testimonials from "@/components/home/Testimonials";
import BeforeAfter from "@/components/home/BeforeAfter";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 4.1 Hero — full-screen video + CTA + trust badges */}
      <Hero />
      {/* 4.2 Trust Badges Bar */}
      <TrustBar />
      {/* 4.3 Benefits — 6 cards, 3-col grid */}
      <Benefits />
      {/* 4.4 Ingredients Preview — horizontal scroll / 4-col grid */}
      <IngredientsPreview />
      {/* 4.5 Our Story — 2-col layout */}
      <OurStory />
      {/* 4.6 How to Use — 3-step guide */}
      <HowToUse />
      {/* 4.7 Testimonials — auto-scroll carousel */}
      <Testimonials />
      {/* 4.8 Before & After Results */}
      <BeforeAfter />
      {/* 4.9 Final CTA Banner */}
      <FinalCTA />
    </div>
  );
}

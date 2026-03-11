import Hero from "./components/Hero";
import Markets from "./components/Markets";
import Features from "./components/Features";
import ImageTextSection from "./components/ImageTextSection";
import Testimonials from "./components/Testimonials";
import PlatformPreview from "./components/PlatformPreview";
import HowItWorks from "./components/HowItWorks";
import CTA from "./components/CTA";
import StatsStrip from "./components/StatsStrip";
import SecuritySection from "./components/SecuritySection";
import MobileAppSection from "./components/MobileAppSection";
import PaymentsSection from "./components/PaymentsSection";
import WhyChooseSection from "./components/WhyChooseSection";
import HomeFAQ from "./components/HomeFAQ";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <StatsStrip />
      <Markets />
      <Features />
      <ImageTextSection />
      <SecuritySection />
      <MobileAppSection />
      <WhyChooseSection />
      <PaymentsSection />
      <Testimonials />
      <PlatformPreview />
      <HomeFAQ />
      <HowItWorks />
      <CTA />
    </main>
  );
}

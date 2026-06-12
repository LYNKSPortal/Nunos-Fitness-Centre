import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import GalleryStrip from "@/components/home/GalleryStrip";
import MembershipPreview from "@/components/home/MembershipPreview";
import PTPreview from "@/components/home/PTPreview";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FacebookSection from "@/components/home/FacebookSection";
import ContactCTA from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <WhyChooseUsSection />
      <GalleryStrip />
      <MembershipPreview />
      <PTPreview />
      <TestimonialsSection />
      <FacebookSection />
      <ContactCTA />
    </>
  );
}

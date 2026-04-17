import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import ReservationSection from "@/components/ReservationSection";
import EventsSection from "@/components/EventsSection";
import InstagramSection from "@/components/InstagramSection";
import MobileClubSection from "@/components/MobileClubSection";
import NewsletterSection from "@/components/NewsletterSection";

export default function Home() {
  return (
    <main data-testid="page-home">
      <HeroSection />
      <IntroSection />
      <ReservationSection />
      <EventsSection />
      <InstagramSection />
      <MobileClubSection />
      <NewsletterSection />
    </main>
  );
}

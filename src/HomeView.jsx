import { useState } from 'react';
import { HeroSlider } from './components/hero/HeroSlider';
import { HeroContent } from './components/hero/HeroContent';
import { QuickBookingCTA } from './components/quickBooking/QuickBookingCTA';
import { WhyChooseUs } from './components/whyChooseUs/WhyChooseUs';
import { ServicesGrid } from './components/services/ServicesGrid';
import { GamingStations } from './components/stations/GamingStations';
import { PricingSection } from './components/pricing/PricingSection';
import { TournamentSection } from './components/tournaments/TournamentSection';
import { GallerySection } from './components/gallery/GallerySection';
import { SnacksDrinksSection } from './components/menu/SnacksDrinksSection';
import { TestimonialSlider } from './components/testimonials/TestimonialSlider';
import { FAQAccordion } from './components/faq/FAQAccordion';
import { ContactSection } from './components/contact/ContactSection';

export const HomeView = ({ onOpenBooking, onOpenAuth, onOpenTournamentPage }) => {
  const [heroSlide, setHeroSlide] = useState(0);

  return (
    <>
      <section id="hero" className="relative h-screen min-h-[700px] w-full overflow-hidden">
        <HeroSlider currentSlide={heroSlide} onSlideChange={setHeroSlide} />
        <HeroContent currentSlide={heroSlide} onOpenBooking={() => onOpenBooking()} />
      </section>

      <QuickBookingCTA onOpenBookingWithCategory={(category) => onOpenBooking(category)} />

      <WhyChooseUs />
      <ServicesGrid />
      <GamingStations onSelectStation={(station) => onOpenBooking(station?.id)} />
      <PricingSection />
      <TournamentSection onOpenTournamentPage={onOpenTournamentPage} />

      <GallerySection />
      <SnacksDrinksSection onRequireAuth={onOpenAuth} />
      <TestimonialSlider />
      <FAQAccordion />
      <ContactSection />
    </>
  );
};

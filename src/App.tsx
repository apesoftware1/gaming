import React, { useState } from 'react';
import { Navbar } from './components/navbar/Navbar';
import { HeroSlider } from './components/hero/HeroSlider';
import { HeroContent } from './components/hero/HeroContent';
import { QuickBookingCTA } from './components/quickBooking/QuickBookingCTA';
import { WhyChooseUs } from './components/whyChooseUs/WhyChooseUs';
import { ServicesGrid } from './components/services/ServicesGrid';
import { GamingStations } from './components/stations/GamingStations';
import { PricingSection } from './components/pricing/PricingSection';
import { TournamentSection } from './components/tournaments/TournamentSection';
import { TournamentPage } from './components/tournaments/TournamentPage';
import { GallerySection } from './components/gallery/GallerySection';
import { SnacksDrinksSection } from './components/menu/SnacksDrinksSection';
import { TestimonialSlider } from './components/testimonials/TestimonialSlider';
import { FAQAccordion } from './components/faq/FAQAccordion';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/footer/Footer';
import { BookingModal } from './components/booking/BookingModal';
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp';
import { GamingStation, PricingPlan } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'tournaments'>('home');
  const [heroSlide, setHeroSlide] = useState(0);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingCategory, setBookingCategory] = useState<'pc' | 'ps5' | 'vip' | 'stream' | undefined>(undefined);

  const handleOpenBooking = (category?: 'pc' | 'ps5' | 'vip' | 'stream') => {
    setBookingCategory(category);
    setBookingModalOpen(true);
  };

  const handleSelectStation = (station: GamingStation) => {
    setBookingCategory(station.category);
    setBookingModalOpen(true);
  };

  const handleSelectPricingPlan = (plan: PricingPlan) => {
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#E10600] selection:text-white relative">
      {/* Navbar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenTournamentPage={() => {
          setCurrentView('tournaments');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onGoHome={() => {
          setCurrentView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currentView={currentView}
      />

      {currentView === 'tournaments' ? (
        <TournamentPage
          onBackToHome={() => {
            setCurrentView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : (
        <>
          {/* Hero Section */}
          <section id="hero" className="relative h-screen min-h-[700px] w-full overflow-hidden">
            <HeroSlider currentSlide={heroSlide} onSlideChange={setHeroSlide} />
            <HeroContent
              currentSlide={heroSlide}
              onOpenBooking={() => handleOpenBooking()}
            />
          </section>

          {/* Quick Booking CTA Bar */}
          <QuickBookingCTA
            onOpenBookingWithCategory={(cat) => handleOpenBooking(cat)}
          />

          {/* Why Choose Us & Statistics */}
          <WhyChooseUs />

          {/* Services Grid */}
          <ServicesGrid />

          {/* Gaming Stations Lineup */}
          <GamingStations onSelectStation={handleSelectStation} />

          {/* Pricing Section */}
          <PricingSection onSelectPlan={handleSelectPricingPlan} />

          {/* Current Tournaments */}
          <TournamentSection
            onOpenTournamentPage={() => {
              setCurrentView('tournaments');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          {/* Photo Gallery */}
          <GallerySection />

          {/* Snacks & Drinks Café Menu */}
          <SnacksDrinksSection />

          {/* Testimonials */}
          <TestimonialSlider />

          {/* FAQ Accordion */}
          <FAQAccordion />

          {/* Contact & Map */}
          <ContactSection />
        </>
      )}

      {/* Footer */}
      <Footer />

      {/* Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialStationCategory={bookingCategory}
      />

      {/* Floating WhatsApp Action */}
      <FloatingWhatsApp />
    </div>
  );
}


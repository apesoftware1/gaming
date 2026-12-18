import { HERO_SLIDES } from '../../data/heroSlides';
import { HeroHeading } from './HeroHeading';
import { HeroCallToAction } from './HeroCallToAction';
import { HeroScrollIndicator } from './HeroScrollIndicator';

export const HeroContent = ({ currentSlide, onOpenBooking }) => {
  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center pt-20 pb-12">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center space-y-6 sm:space-y-8">
        <HeroHeading slide={slide} />

        <HeroCallToAction onOpenBooking={onOpenBooking} />
      </div>

      {/* Bottom Scroll Indicator */}
      <HeroScrollIndicator />
    </div>
  );
};

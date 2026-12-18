import { WhyChooseUsHeader } from './WhyChooseUsHeader';
import { StatCountersBanner } from './StatCountersBanner';
import { FeaturePillarGrid } from './FeaturePillarGrid';

export const WhyChooseUs = () => (
  <section id="why-us" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
    {/* Background Subtle Grid & Lighting */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
    <div className="absolute top-1/2 -left-32 w-80 h-80 bg-[#E10600]/10 rounded-full blur-3xl pointer-events-none" />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <WhyChooseUsHeader />

      <StatCountersBanner />

      <FeaturePillarGrid />
    </div>
  </section>
);

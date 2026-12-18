import { MapPin } from 'lucide-react';
import { ContactInfoCards } from './ContactInfoCards';
import { QuickMessageForm } from './QuickMessageForm';
import { LocationMapCard } from './LocationMapCard';

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5 text-[#E10600]" />
            <span>FIND US & GET IN TOUCH</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            LOCATION & <span className="text-[#E10600] text-glow-red">CONTACT</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Drop by our flagship arena, send us a WhatsApp message for station reservations, or enquire about clan events.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-8">
            <ContactInfoCards />
            <QuickMessageForm />
          </div>

          <div className="lg:col-span-6 space-y-4">
            <LocationMapCard />
          </div>
        </div>
      </div>
    </section>
  );
};

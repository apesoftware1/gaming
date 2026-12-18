import { MapPin, Clock, Phone, Mail } from 'lucide-react';

const ContactInfoCard = ({ icon: Icon, title, children }) => (
  <div className="p-5 rounded-2xl bg-[#171717] border border-white/10 space-y-2">
    <div className="w-10 h-10 rounded-xl bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/40 flex items-center justify-center">
      <Icon className="w-5 h-5" />
    </div>
    <h4 className="font-heading font-bold text-white text-sm uppercase">{title}</h4>
    {children}
  </div>
);

export const ContactInfoCards = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <ContactInfoCard icon={MapPin} title="LOCATION">
      <p className="text-gray-300 text-xs">142 Cyber Square, Esports District, Johannesburg, South Africa</p>
    </ContactInfoCard>

    <ContactInfoCard icon={Clock} title="OPENING HOURS">
      <p className="text-gray-300 text-xs">OPEN 24 HOURS / 7 DAYS A WEEK</p>
      <span className="text-[10px] text-emerald-400 font-bold uppercase">Always Open</span>
    </ContactInfoCard>

    <ContactInfoCard icon={Phone} title="PHONE & WHATSAPP">
      <p className="text-gray-300 text-xs">+27 11 800 4263</p>
      <p className="text-emerald-400 text-xs font-bold">WhatsApp: +27 82 000 4263</p>
    </ContactInfoCard>

    <ContactInfoCard icon={Mail} title="EMAIL ENQUIRIES">
      <p className="text-gray-300 text-xs">contact@nexusgaming.co.za</p>
    </ContactInfoCard>
  </div>
);

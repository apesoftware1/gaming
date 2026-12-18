import { Clock, MapPin, Phone, Mail } from 'lucide-react';

export const FooterContactColumn = () => (
  <div className="space-y-3">
    <h4 className="font-heading font-extrabold text-white text-sm uppercase tracking-wider">
      LOCATION & HOURS
    </h4>
    <div className="space-y-2 text-xs">
      <p className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-[#E10600]" /> Open 24/7 (Mon - Sun)
      </p>
      <p className="flex items-start gap-2">
        <MapPin className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" /> 142 Cyber Square, Esports District, Johannesburg
      </p>
      <p className="flex items-center gap-2">
        <Phone className="w-4 h-4 text-[#E10600]" /> +27 11 800 4263
      </p>
      <p className="flex items-center gap-2">
        <Mail className="w-4 h-4 text-[#E10600]" /> contact@nexusgaming.co.za
      </p>
    </div>
  </div>
);

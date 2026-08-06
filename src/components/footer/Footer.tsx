import React from 'react';
import { Monitor, Phone, MapPin, Mail, Clock, ArrowUp, Instagram, Twitter, Youtube, Disc as Discord } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] text-gray-400 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Company */}
          <div className="space-y-4">
            <a href="#hero" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#171717] border border-[#E10600]/40 flex items-center justify-center text-[#E10600]">
                <Monitor className="w-5 h-5" />
              </div>
              <span className="font-heading font-black text-xl tracking-wider text-white">
                NEXUS <span className="text-[#E10600]">GAMING</span>
              </span>
            </a>
            <p className="text-xs text-gray-400 leading-relaxed">
              Premier esports arena and internet café featuring RTX 4090 rigs, PS5 OLED lounges, 10Gbps fiber, and deskside gourmet catering.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Twitter, label: 'Twitter' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Youtube, label: 'YouTube' },
                { icon: Discord, label: 'Discord' },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href="#"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl bg-[#171717] border border-white/10 text-gray-300 hover:text-white hover:border-[#E10600] hover:bg-[#E10600]/20 flex items-center justify-center transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="space-y-3">
            <h4 className="font-heading font-extrabold text-white text-sm uppercase tracking-wider">
              SERVICES
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#stations" className="hover:text-[#E10600] transition-colors">
                  RTX 4090 Gaming PCs
                </a>
              </li>
              <li>
                <a href="#stations" className="hover:text-[#E10600] transition-colors">
                  PS5 & 4K OLED Lounge
                </a>
              </li>
              <li>
                <a href="#stations" className="hover:text-[#E10600] transition-colors">
                  Soundproof Streamer Pods
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#E10600] transition-colors">
                  10Gbps Ultra-Low Latency Fiber
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#E10600] transition-colors">
                  Color Printing & Scanning
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-extrabold text-white text-sm uppercase tracking-wider">
              QUICK LINKS
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#hero" className="hover:text-[#E10600] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#E10600] transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#E10600] transition-colors">
                  Pricing & Passes
                </a>
              </li>
              <li>
                <a href="#tournaments" className="hover:text-[#E10600] transition-colors">
                  Weekend Tournaments
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#E10600] transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#E10600] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Location & Hours */}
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
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 NEXUS Internet Café & Gaming Arena. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <span>BACK TO TOP</span>
            <div className="p-2 rounded-lg bg-[#171717] border border-white/10">
              <ArrowUp className="w-4 h-4 text-[#E10600]" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

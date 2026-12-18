import { ArrowUp } from 'lucide-react';
import { FooterBrandColumn } from './FooterBrandColumn';
import { FooterLinkColumn } from './FooterLinkColumn';
import { FooterContactColumn } from './FooterContactColumn';

const SERVICE_LINKS = [
  { label: 'RTX 4090 Gaming PCs', href: '/#stations' },
  { label: 'PS5 & 4K OLED Lounge', href: '/#stations' },
  { label: 'Soundproof Streamer Pods', href: '/#stations' },
  { label: '10Gbps Ultra-Low Latency Fiber', href: '/#why-us' },
  { label: 'Color Printing & Scanning', href: '/#why-us' },
];

const QUICK_LINKS = [
  { label: 'Home', href: '/#hero' },
  { label: 'Why Choose Us', href: '/#why-us' },
  { label: 'Pricing & Passes', href: '/#pricing' },
  { label: 'Weekend Tournaments', href: '/#tournaments' },
  { label: 'Photo Gallery', href: '/#gallery' },
  { label: 'FAQ', href: '/#faq' },
];

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] text-gray-400 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <FooterBrandColumn />
          <FooterLinkColumn title="SERVICES" links={SERVICE_LINKS} />
          <FooterLinkColumn title="QUICK LINKS" links={QUICK_LINKS} />
          <FooterContactColumn />
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 Game Arena Internet Café & Gaming. All rights reserved.</p>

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

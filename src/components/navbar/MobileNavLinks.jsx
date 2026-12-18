import { motion } from 'motion/react';
import { Phone, MapPin, Calendar, Clock, Trophy, Coffee, Monitor } from 'lucide-react';
import { MobileAccountLinks } from './MobileAccountLinks';

const NAV_LINKS = [
  { name: 'Home', href: '/#hero', icon: Monitor },
  { name: 'Why Choose Us', href: '/#why-us', icon: Clock },
  { name: 'Gaming Stations', href: '/#stations', icon: Monitor },
  { name: 'Pricing', href: '/#pricing', icon: Calendar },
  { name: 'Tournaments', href: '/#tournaments', icon: Trophy },
  { name: 'Gallery', href: '/#gallery', icon: Monitor },
  { name: 'Gamer Fuel', href: '/#menu', icon: Coffee },
  { name: 'Contact & Map', href: '/#contact', icon: MapPin },
];

const LINK_CLASS_NAME =
  'flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-[#E10600]/10 hover:border hover:border-[#E10600]/30 transition-all font-medium text-base group';

const LIST_VARIANTS = { hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.06 } } };
const ITEM_VARIANTS = { hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } };

/** Drawer links, revealed one-by-one after the panel slides in. */
export const MobileNavLinks = ({ onClose, onOpenAuth }) => (
  <motion.div variants={LIST_VARIANTS} initial="hidden" animate="show" className="space-y-2">
    {NAV_LINKS.map((link) => {
      const Icon = link.icon;
      return (
        <motion.a
          key={link.name}
          variants={ITEM_VARIANTS}
          href={link.href}
          onClick={onClose}
          className={LINK_CLASS_NAME}
        >
          <Icon className="w-5 h-5 text-[#E10600] group-hover:scale-110 transition-transform" />
          <span>{link.name}</span>
        </motion.a>
      );
    })}
    <MobileAccountLinks onClose={onClose} onOpenAuth={onOpenAuth} />
  </motion.div>
);

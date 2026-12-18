import { MessageSquare, MessageCircle, Phone, Mail, AlertTriangle } from 'lucide-react';

// No backend contact/message endpoint is documented for this application (see the M9 Phase 2
// record in GAME_ARENA_FRONTEND_ROADMAP.md). The panel therefore presents the real contact
// channels only, and never reports that a message was sent. The channel values mirror the
// details already shown by ContactInfoCards and FloatingWhatsApp.
const WHATSAPP_URL =
  'https://wa.me/27820004263?text=Hi%20Game%20Arena%2C%20I%20have%20an%20enquiry';

const CONTACT_CHANNELS = [
  {
    id: 'whatsapp',
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+27 82 000 4263',
    href: WHATSAPP_URL,
    external: true,
  },
  { id: 'phone', icon: Phone, label: 'Phone', value: '+27 11 800 4263', href: 'tel:+27118004263' },
  {
    id: 'email',
    icon: Mail,
    label: 'Email',
    value: 'contact@nexusgaming.co.za',
    href: 'mailto:contact@nexusgaming.co.za',
  },
];

export const QuickMessageForm = () => (
  <div className="p-6 rounded-2xl bg-[#171717] border border-white/10 space-y-4">
    <h3 className="font-heading font-bold text-white text-lg uppercase flex items-center gap-2">
      <MessageSquare className="w-5 h-5 text-[#E10600]" />
      CONTACT THE TEAM
    </h3>

    <div className="flex items-start gap-3 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-200 text-xs leading-relaxed">
      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
      <p>
        Online message submission is not available on this website yet, so we cannot accept
        enquiries here. Please reach the team directly using one of the channels below.
      </p>
    </div>

    <div className="space-y-2">
      {CONTACT_CHANNELS.map(({ id, icon: Icon, label, value, href, external }) => (
        <a
          key={id}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-black/40 border border-white/10 hover:border-[#E10600] transition-colors"
        >
          <span className="flex items-center gap-3 text-xs text-gray-300">
            <Icon className="w-4 h-4 text-[#E10600]" />
            {label}
          </span>
          <span className="text-xs font-bold text-white">{value}</span>
        </a>
      ))}
    </div>
  </div>
);

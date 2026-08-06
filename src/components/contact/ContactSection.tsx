import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Navigation, ExternalLink, Send, CheckCircle2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formSent, setFormSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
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

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Details & Quick Form */}
          <div className="lg:col-span-6 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#171717] border border-white/10 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/40 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-white text-sm uppercase">LOCATION</h4>
                <p className="text-gray-300 text-xs">142 Cyber Square, Esports District, Johannesburg, South Africa</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#171717] border border-white/10 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/40 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-white text-sm uppercase">OPENING HOURS</h4>
                <p className="text-gray-300 text-xs">OPEN 24 HOURS / 7 DAYS A WEEK</p>
                <span className="text-[10px] text-emerald-400 font-bold uppercase">Always Open</span>
              </div>

              <div className="p-5 rounded-2xl bg-[#171717] border border-white/10 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/40 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-white text-sm uppercase">PHONE & WHATSAPP</h4>
                <p className="text-gray-300 text-xs">+27 11 800 4263</p>
                <p className="text-emerald-400 text-xs font-bold">WhatsApp: +27 82 000 4263</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#171717] border border-white/10 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/40 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-white text-sm uppercase">EMAIL ENQUIRIES</h4>
                <p className="text-gray-300 text-xs">contact@nexusgaming.co.za</p>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="p-6 rounded-2xl bg-[#171717] border border-white/10 space-y-4">
              <h3 className="font-heading font-bold text-white text-lg uppercase flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#E10600]" />
                SEND QUICK MESSAGE
              </h3>

              {!formSent ? (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#E10600] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#E10600] focus:outline-none"
                    />
                  </div>
                  <textarea
                    required
                    rows={3}
                    placeholder="Message or clan booking request..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl p-3 text-xs text-white focus:border-[#E10600] focus:outline-none resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#E10600] hover:bg-red-700 text-white font-heading font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(225,6,0,0.4)]"
                  >
                    <Send className="w-4 h-4" />
                    <span>TRANSMIT MESSAGE</span>
                  </button>
                </form>
              ) : (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs text-center space-y-2">
                  <CheckCircle2 className="w-6 h-6 mx-auto" />
                  <p className="font-heading font-bold">MESSAGE TRANSMITTED!</p>
                  <p className="text-gray-300">We will respond within 15 minutes.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Map Placeholder Frame */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative h-[480px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black group">
              {/* Map Background Imagery */}
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80"
                alt="Arena Location Map"
                className="w-full h-full object-cover opacity-60 contrast-125 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-black/40 to-transparent" />

              {/* Pin Overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-[#E10600] text-white flex items-center justify-center shadow-[0_0_30px_#E10600] animate-bounce">
                    <Navigation className="w-6 h-6" />
                  </div>
                  <span className="absolute inset-0 rounded-full bg-[#E10600] animate-ping opacity-75"></span>
                </div>
                <div className="px-4 py-2 rounded-xl bg-black/90 border border-[#E10600] backdrop-blur-md text-center shadow-2xl">
                  <span className="font-heading font-black text-white text-xs uppercase tracking-wider block">
                    NEXUS ARENA FLAGSHIP
                  </span>
                  <span className="text-[10px] text-gray-400">142 Cyber Square, JHB</span>
                </div>
              </div>

              {/* Map Controls Card overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#171717]/90 border border-white/10 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs space-y-1">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>PARKING AVAILABLE ON SITE</span>
                  </div>
                  <p className="text-gray-300">Secure 24/7 underground parking & security.</p>
                </div>

                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#E10600] hover:bg-red-700 text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_20px_rgba(225,6,0,0.5)] transition-all flex items-center gap-2 whitespace-nowrap"
                >
                  <span>GET DIRECTIONS</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

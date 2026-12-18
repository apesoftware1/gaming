import { ScrollText } from 'lucide-react';

/**
 * The venue's own rules text, published on the tournament record. It is rendered verbatim and
 * omitted entirely when the venue has not written any — no generic house policy is substituted.
 */
export const TournamentRules = ({ rules }) => {
  if (!rules) return null;

  return (
    <section className="p-5 rounded-2xl bg-[#171717] border border-white/10 space-y-3">
      <h2 className="flex items-center gap-2 font-heading font-extrabold text-xs text-white uppercase tracking-widest">
        <ScrollText className="w-4 h-4 text-[#E10600]" />
        <span>Tournament rules</span>
      </h2>
      <p className="text-xs text-gray-300 leading-relaxed whitespace-pre-line">{rules}</p>
    </section>
  );
};

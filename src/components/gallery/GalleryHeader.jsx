import { Camera } from 'lucide-react';

export const GalleryHeader = () => (
  <div className="text-center max-w-3xl mx-auto space-y-3">
    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
      <Camera className="w-3.5 h-3.5 text-[#E10600]" />
      <span>ARENA TOUR & HIGHLIGHTS</span>
    </div>
    <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
      ARENA <span className="text-[#E10600] text-glow-red">GALLERY</span>
    </h2>
    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
      Take a visual tour inside NEXUS Gaming Arena. Check out our RGB rigs, PS5 lounges, barista coffee bar, and tournament crowds.
    </p>
    <p className="text-[11px] text-gray-500 leading-relaxed">
      Images are illustrative stock photography and are not photographs of the venue.
    </p>
  </div>
);

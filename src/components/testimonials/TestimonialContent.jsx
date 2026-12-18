import { Star, Gamepad2 } from 'lucide-react';

export const TestimonialContent = ({ testimonial }) => {
  return (
    <>
      {/* Avatar */}
      <div className="relative shrink-0">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-[#E10600] shadow-[0_0_20px_rgba(225,6,0,0.4)]"
        />
        <span className="absolute -bottom-2 -right-2 p-1.5 rounded-lg bg-[#E10600] text-white shadow-md">
          <Gamepad2 className="w-4 h-4" />
        </span>
      </div>

      {/* Quote & Author Info */}
      <div className="space-y-4 flex-1">
        {/* Rating Stars */}
        <div className="flex items-center justify-center sm:justify-start gap-1">
          {[...Array(testimonial.rating)].map((_, starIndex) => (
            <Star key={starIndex} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          ))}
        </div>

        {/* Comment */}
        <p className="text-gray-200 text-base sm:text-lg leading-relaxed font-normal italic">
          "{testimonial.comment}"
        </p>

        {/* Author Info */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
          <div>
            <h4 className="font-heading font-black text-white text-base uppercase">
              {testimonial.name}
            </h4>
            <p className="text-xs text-gray-400 font-medium">{testimonial.handle}</p>
          </div>
          <span className="hidden sm:inline text-gray-600">•</span>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-[#E10600]/20 border border-[#E10600]/40 text-[#E10600] text-[10px] font-heading font-extrabold uppercase">
              {testimonial.favoriteGame}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white/10 text-gray-300 text-[10px] font-heading font-extrabold uppercase">
              {testimonial.rank}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

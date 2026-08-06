import React, { useEffect, useState, useRef } from 'react';

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export const StatCounter: React.FC<StatCounterProps> = ({ value, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div ref={containerRef} className="text-center space-y-1">
      <div className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
        <span className="text-[#E10600]">{count}</span>
        <span className="text-white">{suffix}</span>
      </div>
      <p className="text-xs sm:text-sm font-heading font-bold text-gray-400 uppercase tracking-wider">
        {label}
      </p>
    </div>
  );
};

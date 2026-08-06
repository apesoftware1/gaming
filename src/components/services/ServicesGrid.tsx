import React from 'react';
import { SERVICES } from '../../data/mockData';
import { ServiceCard } from './ServiceCard';
import { Sparkles } from 'lucide-react';

export const ServicesGrid: React.FC = () => {
  return (
    <section className="py-16 bg-[#0A0A0A] border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
              SERVICES & <span className="text-[#E10600]">AMENITIES</span>
            </h2>
          </div>
          <p className="text-gray-400 text-xs sm:text-sm max-w-md">
            From competitive esports rigs to high-speed internet work pods, printing services, and console lounges.
          </p>
        </div>

        {/* 4 Column Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { CAL_BOOKING_URL, DRIVE_SHOWCASE_URL } from '../data/content';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onOpenWork: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking, onOpenWork }) => {
  return (
    <section
      className="glow-card-hero rounded-[30px] px-6 pt-10 pb-12 flex flex-col items-center text-center shadow-2xl relative"
      data-purpose="hero-presentation"
    >
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] uppercase tracking-wider text-slate-300 mb-6 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-[#3D6BFF]"></span>
        APEX MEDIA ARM
      </div>

      {/* Hero Headline */}
      <h1 className="text-[28px] sm:text-[32px] leading-[1.14] font-bold tracking-tight text-white mb-5 font-display">
        Visual partners for companies, startups, founders & creators building something worth paying attention to.
      </h1>

      {/* Subheadline text */}
      <p className="text-[14px] leading-relaxed text-slate-300 max-w-[340px] font-normal mb-8">
        We turn insight, numbers, and story into content built to hold attention.
      </p>

      {/* CTA Action Buttons */}
      <div className="w-full flex items-center justify-center gap-3 relative z-10">
        <button
          onClick={onOpenBooking}
          className="flex-1 py-3.5 px-4 bg-white text-black font-bold text-sm rounded-2xl shadow-md hover:bg-slate-100 active:scale-[0.98] transition-all text-center cursor-pointer"
        >
          Book a Call
        </button>
        <button
          onClick={onOpenWork}
          className="flex-1 py-3.5 px-4 bg-[#143CB8]/80 hover:bg-[#1848E0] text-white font-semibold text-sm rounded-2xl border border-blue-400/30 backdrop-blur-md active:scale-[0.98] transition-all text-center shadow-lg cursor-pointer"
        >
          See Our Work
        </button>
      </div>

      {/* Soft Electric Blue Spot Glow Behind Buttons */}
      <div className="w-40 h-8 bg-[#3D6BFF]/40 rounded-full filter blur-xl absolute bottom-2 left-1/2 -translate-x-1/2 opacity-75 pointer-events-none"></div>
    </section>
  );
};

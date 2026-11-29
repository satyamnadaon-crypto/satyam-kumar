import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CAL_BOOKING_URL, DRIVE_SHOWCASE_URL } from '../../data/content';

export const FinalCta: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-8 max-w-5xl mx-auto">
      <div className="surface-card p-10 sm:p-14 md:p-18 text-center flex flex-col items-center relative overflow-hidden shadow-2xl">
        {/* Soft atmospheric cloud vapor light */}
        <div className="w-96 h-36 bg-[#1a2b48]/35 rounded-full filter blur-3xl absolute -bottom-10 left-1/2 -translate-x-1/2 pointer-events-none" />

        <h2 className="font-headline font-bold text-2xl sm:text-3xl md:text-4xl text-[#EDEFF2] max-w-xl mb-4 leading-tight relative z-10">
          Let's build content that holds attention.
        </h2>
        <p className="text-sm sm:text-base text-[#8B93A1] max-w-md font-light mb-8 leading-relaxed relative z-10">
          Book a quick 15-minute call. We'll understand your content, your metrics, and calculate your target retention lift.
        </p>

        {/* CTA Button Pair - Clean pills with NO blue light/glow */}
        <div className="flex flex-col sm:flex-row items-center gap-3.5 relative z-10">
          {/* Primary Button: Solid White Pill */}
          <a
            href={CAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#EDEFF2] hover:bg-white text-[#0B0D10] font-semibold text-sm px-7 py-3.5 rounded-full transition-all active:scale-95 shadow-lg cursor-pointer"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="w-4 h-4 text-[#0B0D10]" />
          </a>

          {/* Secondary Button: Clean Translucent Pill */}
          <a
            href={DRIVE_SHOWCASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-[#EDEFF2] border border-white/15 font-medium text-sm px-7 py-3.5 rounded-full transition-all active:scale-95 backdrop-blur-md cursor-pointer"
          >
            <span>See Our Work</span>
            <ArrowUpRight className="w-4 h-4 text-[#EDEFF2]" />
          </a>
        </div>
      </div>
    </section>
  );
};

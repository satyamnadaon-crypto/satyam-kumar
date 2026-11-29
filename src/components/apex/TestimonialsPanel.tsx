import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DRIVE_SHOWCASE_URL } from '../../data/content';

export const TestimonialsPanel: React.FC = () => {
  return (
    <section className="py-6 sm:py-10 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto w-full relative">
      {/* Soft atmospheric cloud lighting */}
      <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-96 h-40 bg-[#162744]/20 rounded-full filter blur-[80px] pointer-events-none" />

      {/* One clean panel: single container with a short line of text plus one button */}
      <div className="surface-card p-8 sm:p-10 md:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-mono text-slate-300 uppercase tracking-wider mb-2">
            Proof
          </div>
          <h2 className="font-headline font-bold text-2xl sm:text-3xl text-[#EDEFF2] tracking-tight">
            What Our Clients Say
          </h2>
          <p className="text-sm sm:text-base text-[#8B93A1] mt-1.5 font-light">
            Real feedback from companies, founders, and venture leads.
          </p>
        </div>

        <a
          href={DRIVE_SHOWCASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#EDEFF2] hover:bg-white text-[#0B0D10] text-sm font-semibold px-6 sm:px-7 py-3 sm:py-3.5 rounded-full transition-all active:scale-95 shadow-xl shrink-0 cursor-pointer"
        >
          <span>View Testimonials</span>
          <ArrowUpRight className="w-4 h-4 text-[#0B0D10]" />
        </a>
      </div>
    </section>
  );
};

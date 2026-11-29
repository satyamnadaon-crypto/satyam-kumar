import React from 'react';
import { CAL_BOOKING_URL, DRIVE_SHOWCASE_URL } from '../data/content';

interface CtaSectionProps {
  onOpenBooking: () => void;
  onOpenWork: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenBooking, onOpenWork }) => {
  return (
    <section
      className="glow-card-cta rounded-[30px] px-6 pt-10 pb-12 flex flex-col items-center text-center shadow-2xl relative mt-3"
      data-purpose="primary-call-to-action"
    >
      {/* Big headline */}
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-6 font-display max-w-[320px]">
        Let's build content that holds attention.
      </h2>

      {/* CTA Buttons */}
      <div className="w-full flex flex-col gap-3 relative z-10">
        <button
          onClick={onOpenBooking}
          className="w-full py-3.5 bg-white text-black font-bold text-sm rounded-2xl shadow-lg hover:bg-slate-100 active:scale-[0.98] transition-all text-center font-sans cursor-pointer"
        >
          Book a Call
        </button>
        <button
          onClick={onOpenWork}
          className="w-full py-3.5 bg-[#143CB8]/75 hover:bg-[#1848E0] text-white font-semibold text-sm rounded-2xl border border-blue-400/30 backdrop-blur-md active:scale-[0.98] transition-all text-center shadow-lg font-sans cursor-pointer"
        >
          See Our Work
        </button>
      </div>

      {/* Soft Electric Blue Diffused Backlight Glow */}
      <div className="w-36 h-10 bg-[#3D6BFF]/45 rounded-full filter blur-2xl absolute bottom-1 left-1/2 -translate-x-1/2 pointer-events-none"></div>
    </section>
  );
};

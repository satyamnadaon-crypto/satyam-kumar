import React from 'react';
import { DRIVE_SHOWCASE_URL } from '../data/content';

interface ShowcasePortalsProps {
  onOpenWorkModal: () => void;
  onOpenTestimonialsModal: () => void;
}

export const ShowcasePortals: React.FC<ShowcasePortalsProps> = ({
  onOpenWorkModal,
  onOpenTestimonialsModal,
}) => {
  return (
    <section className="flex flex-col gap-3 pt-3" data-purpose="proof-and-case-studies">
      {/* Selected Work Panel */}
      <div
        className="p-5 rounded-3xl glass-card flex items-center justify-between shadow-lg hover:border-blue-500/30 transition-all cursor-pointer group"
        id="work"
        onClick={onOpenWorkModal}
      >
        <div>
          <span className="text-[11px] uppercase font-bold text-[#3D6BFF] tracking-wider">
            Showcase
          </span>
          <h4 className="text-base font-bold text-white mt-0.5 font-display group-hover:text-blue-200 transition-colors">
            Selected Work Archive
          </h4>
          <p className="text-xs text-slate-400">Launch videos, podcasts &amp; short films.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenWorkModal();
            }}
            className="px-4 py-2.5 bg-white text-black text-xs font-bold rounded-xl active:scale-95 transition-transform flex items-center gap-1.5 shadow whitespace-nowrap hover:bg-slate-100"
          >
            <span>See the Work</span>
            <span className="text-xs">↗</span>
          </button>
        </div>
      </div>

      {/* Testimonials Panel */}
      <div
        className="p-5 rounded-3xl glass-card flex items-center justify-between shadow-lg hover:border-emerald-500/30 transition-all cursor-pointer group"
        id="testimonials"
        onClick={onOpenTestimonialsModal}
      >
        <div>
          <span className="text-[11px] uppercase font-bold text-emerald-400 tracking-wider">
            Client Words
          </span>
          <h4 className="text-base font-bold text-white mt-0.5 font-display group-hover:text-emerald-200 transition-colors">
            What Our Clients Say
          </h4>
          <p className="text-xs text-slate-400">Venture leads and tech founders.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenTestimonialsModal();
            }}
            className="px-4 py-2.5 bg-[#172033] hover:bg-[#1E2B45] text-white text-xs font-semibold rounded-xl border border-white/10 active:scale-95 transition-transform flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>View Testimonials</span>
            <span className="text-xs">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
};

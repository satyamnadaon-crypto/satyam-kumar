import React from 'react';
import { X, Quote, Sparkles, ExternalLink } from 'lucide-react';
import { TESTIMONIALS, CAL_BOOKING_URL, DRIVE_SHOWCASE_URL } from '../data/content';

interface TestimonialsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const TestimonialsModal: React.FC<TestimonialsModalProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#0E121A] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Glow Accent */}
        <div className="w-56 h-12 bg-emerald-500/20 rounded-full filter blur-3xl absolute -top-4 left-1/2 -translate-x-1/2 pointer-events-none"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close testimonials modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400 uppercase tracking-wider mb-2">
            Client Words
          </div>
          <h3 className="text-2xl font-bold text-white font-display">
            What Our Clients Say
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Perspectives from venture leads, AI architects, and high-growth founders.
          </p>
        </div>

        {/* Testimonials list */}
        <div className="overflow-y-auto space-y-4 pr-1 flex-1">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl ${item.avatarBg} text-white font-display font-bold flex items-center justify-center text-sm shadow-md`}
                  >
                    {item.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-display">
                      {item.author}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {item.role}, <span className="text-slate-300">{item.company}</span>
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400">
                  {item.metric}
                </span>
              </div>

              <div className="relative pl-3 border-l-2 border-[#3D6BFF]/40 text-xs text-slate-200 leading-relaxed italic">
                "{item.quote}"
              </div>
            </div>
          ))}
        </div>

        {/* Bottom actions */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
          <a
            href={DRIVE_SHOWCASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-4 py-2.5 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded-xl border border-white/10 flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>See Testimonials in Vault</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>

          <button
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="w-full sm:w-auto px-5 py-2.5 bg-white text-black text-xs font-bold rounded-xl active:scale-95 transition-transform hover:bg-slate-100 cursor-pointer"
          >
            Book Strategy Call
          </button>
        </div>
      </div>
    </div>
  );
};

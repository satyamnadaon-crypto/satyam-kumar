import React from 'react';
import { X, ExternalLink, Play, TrendingUp, Sparkles, FolderOpen } from 'lucide-react';
import { WORK_CASES, DRIVE_SHOWCASE_URL } from '../data/content';

interface WorkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const WorkModal: React.FC<WorkModalProps> = ({ isOpen, onClose, onOpenBooking }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0E121A] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Glow Accent */}
        <div className="w-64 h-12 bg-blue-600/25 rounded-full filter blur-3xl absolute -top-4 left-1/2 -translate-x-1/2 pointer-events-none"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close work modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-mono text-[#3D6BFF] uppercase tracking-wider mb-2">
            Selected Work Archive
          </div>
          <h3 className="text-2xl font-bold text-white font-display">
            Engineered for Hold Rate
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Explore recent launch films, founder documentaries, and retention-sculpted edits.
          </p>
        </div>

        {/* Work items list */}
        <div className="overflow-y-auto space-y-4 pr-1 flex-1">
          {WORK_CASES.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/40 transition-all flex flex-col sm:flex-row gap-4 group"
            >
              <div className="relative w-full sm:w-44 aspect-video rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-white/5">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-white/90 text-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-4 h-4 fill-black ml-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[9px] text-white">
                  {item.duration}
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {item.retentionLift}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white font-display mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] text-slate-400 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="ml-auto text-[10px] text-slate-400 font-mono">
                    {item.views}
                  </span>
                </div>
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
            <FolderOpen className="w-3.5 h-3.5 text-blue-400" />
            <span>Open Google Drive Vault</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>

          <button
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="w-full sm:w-auto px-5 py-2.5 bg-white text-black text-xs font-bold rounded-xl active:scale-95 transition-transform hover:bg-slate-100 cursor-pointer"
          >
            Discuss Your Content
          </button>
        </div>
      </div>
    </div>
  );
};

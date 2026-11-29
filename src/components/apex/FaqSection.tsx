import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { FAQ_DATA } from '../../data/content';

export const FaqSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-16 sm:py-24 px-4 sm:px-6 md:px-8 max-w-4xl mx-auto w-full">
      {/* Atmospheric multi-chromatic ambient glow behind FAQ */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/15 via-sky-500/15 to-purple-600/15 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="mb-10 sm:mb-14 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-normal text-[#EDEFF2] backdrop-blur-md mb-3 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span>Got Questions?</span>
        </div>
        <h2 className="font-headline font-bold text-2xl sm:text-3xl md:text-4xl text-[#EDEFF2] tracking-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-sm sm:text-base text-[#8B93A1] mt-2 font-light">
          Everything you need to know about working with Apex Media.
        </p>
      </div>

      <div className="space-y-3.5 relative z-10">
        {FAQ_DATA.map((faq, index) => {
          const isOpen = openFaq === faq.id;
          const formattedIndex = String(index + 1).padStart(2, '0');

          return (
            <div
              key={faq.id}
              className={`group relative rounded-[22px] transition-all duration-400 overflow-hidden backdrop-blur-xl ${
                isOpen
                  ? 'bg-gradient-to-b from-[#141A28] via-[#0E1420] to-[#0A0E17] border border-sky-400/35 shadow-[0_12px_36px_-8px_rgba(56,189,248,0.22),0_0_20px_rgba(99,102,241,0.15)] ring-1 ring-sky-400/20'
                  : 'bg-[#101520]/80 border border-white/10 hover:border-white/20 hover:bg-[#131926]/90 hover:shadow-[0_8px_24px_-6px_rgba(0,0,0,0.5)]'
              }`}
            >
              {/* Luminous dynamic ambient glow effect during animation */}
              <div
                className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
                  isOpen ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background:
                    'radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.14) 0%, rgba(99, 102, 241, 0.08) 40%, transparent 75%)',
                }}
              />

              {/* Shimmering top accent border when active */}
              <div
                className={`absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-400 to-transparent transition-opacity duration-500 ${
                  isOpen ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                className="w-full p-4 sm:p-5 md:p-6 text-left flex items-center justify-between gap-3.5 sm:gap-5 cursor-pointer relative z-10 focus:outline-none"
              >
                <div className="flex items-center gap-3 sm:gap-4 flex-1">
                  {/* Animated index badge with color transition */}
                  <span
                    className={`shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center text-xs font-mono font-semibold transition-all duration-400 ${
                      isOpen
                        ? 'bg-gradient-to-br from-sky-400 to-indigo-600 text-white shadow-[0_0_14px_rgba(56,189,248,0.45)] scale-105'
                        : 'bg-white/[0.04] border border-white/10 text-white/40 group-hover:text-white/70 group-hover:border-white/20'
                    }`}
                  >
                    {formattedIndex}
                  </span>

                  {/* Question Title with color luminescence */}
                  <span
                    className={`text-sm sm:text-base font-medium leading-snug transition-colors duration-300 ${
                      isOpen
                        ? 'text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.35)]'
                        : 'text-[#EDEFF2] group-hover:text-white'
                    }`}
                  >
                    {faq.question}
                  </span>
                </div>

                {/* Animated chevron button with color aura */}
                <div
                  className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-400 ${
                    isOpen
                      ? 'bg-gradient-to-r from-sky-500/25 to-indigo-500/25 border-sky-400/50 text-sky-200 rotate-180 shadow-[0_0_14px_rgba(56,189,248,0.35)] scale-110'
                      : 'bg-white/[0.04] border-white/10 text-slate-400 group-hover:bg-white/[0.08] group-hover:border-white/20 group-hover:text-white'
                  }`}
                >
                  <ChevronDown className="w-4 h-4 transition-transform duration-300" />
                </div>
              </button>

              {/* Smooth Grid Accordion Expansion with slide and fade animation */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out relative z-10 ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 sm:px-5 md:px-6 pb-5 sm:pb-6 pt-1">
                    {/* Glowing divider line */}
                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-sky-400/25 to-transparent mb-4" />
                    
                    <p className="text-xs sm:text-sm text-[#9BA3AF] leading-relaxed font-light pl-10 sm:pl-12">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

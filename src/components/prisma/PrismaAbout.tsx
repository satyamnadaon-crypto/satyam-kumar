import React from 'react';
import { WordsPullUpMultiStyle } from '../animations/WordsPullUpMultiStyle';
import { ScrollLinkedParagraph } from '../animations/ScrollLinkedParagraph';

export const PrismaAbout: React.FC = () => {
  const headingSegments = [
    {
      text: 'Engineered for hold rate,',
      className: 'font-normal',
      style: { color: '#E1E0CC' },
    },
    {
      text: 'built for prestige.',
      className: 'font-serif italic font-normal text-[#DEDBC8]',
    },
    {
      text: 'We build worlds that inspire movement.',
      className: 'font-normal',
      style: { color: '#E1E0CC' },
    },
  ];

  const apexManifestoText =
    "There's a lot of scepticism in the market right now — every founder is posting and selling something. Proving what makes you unique usually takes way longer than people expect. Our approach solves that within the first week of onboarding. We know a founder inside out by day 7 — turning raw footage, numbers, and deep domain insights into content people actually watch, finish, and respect.";

  return (
    <section id="about" className="bg-black py-20 sm:py-28 md:py-36 px-4 md:px-6 flex justify-center">
      {/* Inner Card */}
      <div className="w-full max-w-6xl bg-[#101010] rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] p-8 sm:p-14 md:p-20 text-center border border-white/5 relative overflow-hidden shadow-2xl flex flex-col items-center">
        {/* Subtle warm cream ambient lighting */}
        <div className="w-96 h-28 bg-[#DEDBC8]/5 rounded-full filter blur-3xl absolute -top-10 left-1/2 -translate-x-1/2 pointer-events-none"></div>

        {/* Top small label & Status badge */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row items-center gap-3">
          <span
            className="text-[10px] sm:text-xs uppercase tracking-[0.25em] font-medium"
            style={{ color: '#DEDBC8' }}
          >
            TRUSTED BY FUNDS AND FOUNDERS ✦ HIGH SIGNAL CONTENT
          </span>
          <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-[10px] font-mono text-slate-300">Q2 Production Open</span>
          </div>
        </div>

        {/* Main Heading with Multi-Style Pull-Up */}
        <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-4xl mx-auto leading-[1] sm:leading-[0.92] tracking-tight mb-10 sm:mb-14 select-none">
          <WordsPullUpMultiStyle segments={headingSegments} delay={0.1} />
        </div>

        {/* Body paragraph with progressive scroll-linked character opacity animation */}
        <div className="max-w-2xl mx-auto">
          <ScrollLinkedParagraph
            text={apexManifestoText}
            className="text-xs sm:text-sm md:text-base leading-relaxed text-center font-normal"
          />
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { HERO_IMAGE_1, HERO_IMAGE_2 } from '../../data/content';
import { SpotlightCard } from './SpotlightCard';
import { Sparkles, Zap, Eye, ShieldCheck, Flame } from 'lucide-react';

export const Services: React.FC = () => {
  const [img1Error, setImg1Error] = useState(false);
  const [img2Error, setImg2Error] = useState(false);

  const principles = [
    {
      number: '01',
      title: 'Retention',
      icon: Flame,
      tag: '0.8s Micro-Hooks',
      description: 'Hooking and holding viewer focus through calculated cuts, rhythmic cadence, and friction removal.',
    },
    {
      number: '02',
      title: 'Clarity',
      icon: Eye,
      tag: 'Zero Cognitive Load',
      description: 'Distilling dense insights and complex metrics so high-value ideas resonate instantly with audiences.',
    },
    {
      number: '03',
      title: 'Authority',
      icon: ShieldCheck,
      tag: 'Executive Posture',
      description: 'Positioning founders and category creators as definitive, unshakeable industry leaders.',
    },
    {
      number: '04',
      title: 'Consistency',
      icon: Zap,
      tag: 'Studio Caliber',
      description: 'Delivering immaculate visual standards, bespoke color grading, and sonic design across every drop.',
    },
  ];

  return (
    <section id="services" className="relative py-16 sm:py-24 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto">
      {/* Soft atmospheric cloud lighting behind Services */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#1a2d4e]/20 rounded-full filter blur-[100px] pointer-events-none" />

      {/* Section Header */}
      <div className="mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-normal text-[#EDEFF2] backdrop-blur-md mb-3 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span>Services</span>
        </div>
        <h2 className="font-headline font-bold text-2xl sm:text-3xl md:text-4xl text-[#EDEFF2] tracking-tight">
          What We Do
        </h2>
        <p className="text-base text-[#8B93A1] mt-2 font-light max-w-xl">
          Engineered for hold rate. Built for prestige. Hover across any surface to inspect our visual engine.
        </p>
      </div>

      {/* Interactive Bento Grid: Two Hero Service Containers with Interactive Spotlights */}
      <div className="flex flex-col gap-8 sm:gap-10">
        {/* Service 1: Pacing & Retention Editing */}
        <SpotlightCard
          spotlightColor="rgba(56, 189, 248, 0.16)"
          className="p-6 sm:p-8 md:p-10 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Anchor Image */}
            <div className="lg:col-span-6 rounded-[20px] overflow-hidden bg-[#0A0D14] border border-white/10 aspect-[16/10] relative shadow-xl group">
              {!img1Error ? (
                <img
                  src={HERO_IMAGE_1}
                  alt="Pacing & Retention Editing"
                  onError={() => setImg1Error(true)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-[#8B93A1]">
                  Pacing &amp; Retention Editing
                </div>
              )}
              {/* Subtle hover gradient veil */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>

            {/* Description & Plain Dots List */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-sky-300">
                  01 / RETENTION ENGINE
                </span>
              </div>
              <h3 className="font-headline font-bold text-xl sm:text-2xl text-[#EDEFF2] mb-3">
                Pacing &amp; Retention Editing
              </h3>
              <p className="text-sm sm:text-base text-[#8B93A1] leading-relaxed mb-6 font-light">
                Turning raw footage into dynamic, rhythm-driven edits engineered to keep viewers glued from the first second to the last.
              </p>

              {/* Bulleted list with refined hover feedback */}
              <ul className="space-y-2.5 text-sm text-[#8B93A1] font-light">
                <li className="flex items-start gap-2.5">
                  <span className="text-sky-400 mt-1 text-base leading-none">•</span>
                  <span>Hooking viewer focus right from frame one</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-sky-400 mt-1 text-base leading-none">•</span>
                  <span>Calculated micro-cuts calibrated to eliminate friction</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-sky-400 mt-1 text-base leading-none">•</span>
                  <span>Cadence sculpted specifically for completion rates</span>
                </li>
              </ul>
            </div>
          </div>
        </SpotlightCard>

        {/* Service 2: Visual Storytelling for Numbers & Insights */}
        <SpotlightCard
          spotlightColor="rgba(99, 102, 241, 0.16)"
          className="p-6 sm:p-8 md:p-10 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Anchor Image */}
            <div className="lg:col-span-6 rounded-[20px] overflow-hidden bg-[#0A0D14] border border-white/10 aspect-[16/10] relative shadow-xl lg:order-2 group">
              {!img2Error ? (
                <img
                  src={HERO_IMAGE_2}
                  alt="Visual Storytelling for Numbers & Insights"
                  onError={() => setImg2Error(true)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-[#8B93A1]">
                  Visual Storytelling
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>

            {/* Description & Plain Dots List */}
            <div className="lg:col-span-6 flex flex-col justify-center lg:order-1">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-300">
                  02 / VISUAL ARCHITECTURE
                </span>
              </div>
              <h3 className="font-headline font-bold text-xl sm:text-2xl text-[#EDEFF2] mb-3">
                Visual Storytelling for Numbers &amp; Insights
              </h3>
              <p className="text-sm sm:text-base text-[#8B93A1] leading-relaxed mb-6 font-light">
                Translating complex metrics, deep domain expertise, and founder philosophies into arresting, crystal-clear visual narratives.
              </p>

              {/* Bulleted list */}
              <ul className="space-y-2.5 text-sm text-[#8B93A1] font-light">
                <li className="flex items-start gap-2.5">
                  <span className="text-indigo-400 mt-1 text-base leading-none">•</span>
                  <span>Distilling technical complexity into obvious clarity</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-indigo-400 mt-1 text-base leading-none">•</span>
                  <span>Architecting diagrams that contextualize product leverage</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-indigo-400 mt-1 text-base leading-none">•</span>
                  <span>Establishing authoritative, unshakeable category prestige</span>
                </li>
              </ul>
            </div>
          </div>
        </SpotlightCard>
      </div>

      {/* Interactive Bento Sub-Grid: Retention, Clarity, Authority, Consistency */}
      <div className="mt-14 sm:mt-20">
        <div className="flex items-center justify-between mb-6">
          <h4 className="font-headline font-semibold text-lg text-[#EDEFF2]">
            Core Methodologies
          </h4>
          <span className="text-xs font-mono text-slate-500 hidden sm:inline-block">
            HOVER TO ILLUMINATE SPOTLIGHT
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {principles.map((p) => {
            const Icon = p.icon;
            return (
              <SpotlightCard
                key={p.title}
                spotlightColor="rgba(56, 189, 248, 0.18)"
                className="p-6 flex flex-col justify-between group hover:border-white/25 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-8 h-8 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-xs font-mono text-[#EDEFF2] group-hover:bg-sky-500/10 group-hover:border-sky-400/30 group-hover:text-sky-300 transition-colors">
                      {p.number}
                    </div>
                    <Icon className="w-4 h-4 text-slate-500 group-hover:text-sky-400 transition-colors" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400/80 mb-1.5 block">
                    {p.tag}
                  </span>
                  <h5 className="font-headline font-semibold text-base text-[#EDEFF2] mb-1.5 group-hover:text-white transition-colors">
                    {p.title}
                  </h5>
                </div>
                <p className="text-xs sm:text-sm text-[#8B93A1] leading-relaxed font-light mt-2 group-hover:text-slate-300 transition-colors">
                  {p.description}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

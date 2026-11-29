import React, { useState } from 'react';
import { HERO_IMAGE_1, HERO_IMAGE_2 } from '../data/content';

export const ServicesSection: React.FC = () => {
  const [img1Error, setImg1Error] = useState(false);
  const [img2Error, setImg2Error] = useState(false);

  return (
    <section className="flex flex-col gap-5 pt-2" data-purpose="services-showcase" id="services">
      <div className="px-2">
        <h2 className="text-xs font-bold uppercase tracking-widest text-[#3D6BFF] mb-1">
          What We Do
        </h2>
        <h3 className="text-2xl font-bold tracking-tight text-white font-display">
          Engineered for hold rate. Built for prestige.
        </h3>
      </div>

      {/* Feature 1: Pacing & Retention Editing */}
      <article className="rounded-[20px] glass-card p-4 flex flex-col gap-4 shadow-xl group hover:border-blue-500/30 transition-all duration-300">
        <div className="relative rounded-[20px] overflow-hidden aspect-[16/10] bg-[#0A0D14] border border-white/5">
          {!img1Error ? (
            <img
              src={HERO_IMAGE_1}
              alt="Founders collaborating at monitor"
              onError={() => setImg1Error(true)}
              className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-tr from-slate-900 via-blue-950 to-slate-900 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-blue-400 text-xs font-mono font-semibold tracking-wider uppercase mb-1">01 / PACING ENGINE</span>
              <p className="text-slate-300 text-sm font-medium">Cadence-Driven Retention Editing</p>
            </div>
          )}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono font-medium text-slate-300">
            CUT CADENCE: 1.4s AVG
          </div>
        </div>

        <div className="px-1">
          <h4 className="text-lg font-bold text-white mb-2 font-display">
            Pacing &amp; Retention Editing
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            Turning raw footage into dynamic, rhythm-driven edits engineered to keep viewers glued from the first second to the last.
          </p>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start gap-2.5">
              <span className="text-[#3D6BFF] text-sm leading-none mt-0.5">•</span>
              <span>Hooking viewer focus right from frame one</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#3D6BFF] text-sm leading-none mt-0.5">•</span>
              <span>Calculated micro-cuts calibrated to eliminate friction</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#3D6BFF] text-sm leading-none mt-0.5">•</span>
              <span>Cadence sculpted specifically for completion rates</span>
            </li>
          </ul>
        </div>
      </article>

      {/* Feature 2: Visual Storytelling for Numbers & Insights */}
      <article className="rounded-[20px] glass-card p-4 flex flex-col gap-4 shadow-xl group hover:border-blue-500/30 transition-all duration-300">
        <div className="relative rounded-[20px] overflow-hidden aspect-[16/10] bg-[#0A0D14] border border-white/5">
          {!img2Error ? (
            <img
              src={HERO_IMAGE_2}
              alt="Suited figure with CRT television head"
              onError={() => setImg2Error(true)}
              className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-blue-400 text-xs font-mono font-semibold tracking-wider uppercase mb-1">02 / VISUAL ARCHITECTURE</span>
              <p className="text-slate-300 text-sm font-medium">Translating Complex Insight into Cinematic Signal</p>
            </div>
          )}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono font-medium text-slate-300">
            HIGH-SIGNAL FRAMING
          </div>
        </div>

        <div className="px-1">
          <h4 className="text-lg font-bold text-white mb-2 font-display">
            Visual Storytelling for Numbers &amp; Insights
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            Translating complex metrics, deep domain expertise, and founder philosophies into arresting, crystal-clear visual narratives.
          </p>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start gap-2.5">
              <span className="text-[#3D6BFF] text-sm leading-none mt-0.5">•</span>
              <span>Distilling technical complexity into obvious clarity</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#3D6BFF] text-sm leading-none mt-0.5">•</span>
              <span>Architecting diagrams that contextualize product leverage</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#3D6BFF] text-sm leading-none mt-0.5">•</span>
              <span>Establishing authoritative, unshakeable category prestige</span>
            </li>
          </ul>
        </div>
      </article>

      {/* Sub-points 4 Principles grid */}
      <div className="grid grid-cols-2 gap-3 pt-1" id="principles">
        {/* Sub-point 1: Retention */}
        <div className="p-4 rounded-2xl glass-card flex flex-col justify-between h-36 hover:border-blue-500/40 transition-colors">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[#3D6BFF] text-xs font-bold font-display">
            01
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-display">Retention</h4>
            <p className="text-[11px] text-slate-400 leading-snug mt-1">
              Hooking and holding viewer focus through calculated cuts and tempo.
            </p>
          </div>
        </div>

        {/* Sub-point 2: Clarity */}
        <div className="p-4 rounded-2xl glass-card flex flex-col justify-between h-36 hover:border-blue-500/40 transition-colors">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[#3D6BFF] text-xs font-bold font-display">
            02
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-display">Clarity</h4>
            <p className="text-[11px] text-slate-400 leading-snug mt-1">
              Distilling dense insights so high-value ideas resonate instantly.
            </p>
          </div>
        </div>

        {/* Sub-point 3: Authority */}
        <div className="p-4 rounded-2xl glass-card flex flex-col justify-between h-36 hover:border-blue-500/40 transition-colors">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[#3D6BFF] text-xs font-bold font-display">
            03
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-display">Authority</h4>
            <p className="text-[11px] text-slate-400 leading-snug mt-1">
              Positioning founders and companies as definitive category leaders.
            </p>
          </div>
        </div>

        {/* Sub-point 4: Consistency */}
        <div className="p-4 rounded-2xl glass-card flex flex-col justify-between h-36 hover:border-blue-500/40 transition-colors">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[#3D6BFF] text-xs font-bold font-display">
            04
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-display">Consistency</h4>
            <p className="text-[11px] text-slate-400 leading-snug mt-1">
              Delivering studio-grade aesthetic standard across every single drop.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

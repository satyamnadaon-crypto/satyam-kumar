import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, ArrowRight, ChevronDown } from 'lucide-react';
import {
  HERO_IMAGE_1,
  HERO_IMAGE_2,
  FAQ_DATA,
} from '../../data/content';

interface PrismaFeaturesProps {
  onOpenBooking: () => void;
}

export const PrismaFeatures: React.FC<PrismaFeaturesProps> = ({
  onOpenBooking,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-80px' });

  const [img1Error, setImg1Error] = useState(false);
  const [img2Error, setImg2Error] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Exactly the two core features with their respective images
  const coreFeatures = [
    {
      number: '01',
      title: 'Pacing & Retention Editing',
      imageSrc: HERO_IMAGE_1,
      imageError: img1Error,
      onImageError: () => setImg1Error(true),
      tag: '01 / RETENTION ENGINE',
      cadence: 'CADENCE: 1.4s AVG',
      description:
        'Turning raw footage into dynamic, rhythm-driven edits engineered to keep viewers glued from the first second to the last.',
      items: [
        'Hooking viewer focus right from frame one',
        'Calculated micro-cuts calibrated to eliminate friction',
        'Cadence sculpted specifically for completion rates',
      ],
    },
    {
      number: '02',
      title: 'Visual Storytelling for Numbers & Insights',
      imageSrc: HERO_IMAGE_2,
      imageError: img2Error,
      onImageError: () => setImg2Error(true),
      tag: '02 / VISUAL ARCHITECTURE',
      cadence: 'HIGH-SIGNAL FRAMING',
      description:
        'Translating complex metrics, deep domain expertise, and founder philosophies into arresting, crystal-clear visual narratives.',
      items: [
        'Distilling technical complexity into obvious clarity',
        'Architecting diagrams that contextualize product leverage',
        'Establishing authoritative, unshakeable category prestige',
      ],
    },
  ];

  const principles = [
    {
      number: '01',
      title: 'Retention',
      description: 'Hooking and holding viewer focus through calculated cuts and tempo.',
    },
    {
      number: '02',
      title: 'Clarity',
      description: 'Distilling dense insights so high-value ideas resonate instantly.',
    },
    {
      number: '03',
      title: 'Authority',
      description: 'Positioning founders and companies as definitive category leaders.',
    },
    {
      number: '04',
      title: 'Consistency',
      description: 'Delivering studio-grade aesthetic standard across every single drop.',
    },
  ];

  return (
    <section
      id="services"
      className="relative py-12 sm:py-20 md:py-24 px-3 sm:px-6 flex flex-col justify-center overflow-hidden"
    >
      {/* Cloudy atmospheric background nebulas & mist flowing downward */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#1a2944]/30 rounded-full filter blur-[90px] pointer-events-none animate-mist-slow" />
      <div className="absolute top-1/2 -left-20 w-[500px] h-[450px] bg-[#142036]/35 rounded-full filter blur-[100px] pointer-events-none animate-mist-reverse" />
      <div className="absolute bottom-20 -right-20 w-[600px] h-[500px] bg-[#1c2c49]/30 rounded-full filter blur-[110px] pointer-events-none animate-mist-slow" />

      {/* Subtle fractal background noise */}
      <div className="absolute inset-0 bg-noise opacity-[0.14] pointer-events-none" />

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col gap-12 sm:gap-16">
        {/* Section Header: What We Do */}
        <div className="text-center flex flex-col items-center gap-2 max-w-2xl mx-auto px-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-[11px] font-mono tracking-widest text-[#DEDBC8] uppercase mb-1">
            WHAT WE DO
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal leading-tight" style={{ color: '#E1E0CC' }}>
            Built for Hold Rate. Engineered for Authority.
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 max-w-md mt-1 leading-relaxed">
            We turn insight, numbers, and raw founder stories into content people actually watch, complete, and respect.
          </p>
        </div>

        {/* 2 Core Feature Cards with the images */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
        >
          {coreFeatures.map((card, idx) => (
            <motion.article
              key={card.number}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="app-card rounded-3xl p-4 sm:p-6 flex flex-col justify-between shadow-2xl hover:border-[#DEDBC8]/40 transition-all duration-300 group"
            >
              {/* Image & Cadence Tag */}
              <div className="flex flex-col gap-3">
                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#0A0D14] border border-white/10">
                  {!card.imageError && card.imageSrc ? (
                    <img
                      src={card.imageSrc}
                      alt={card.title}
                      onError={card.onImageError}
                      className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#10141E] to-[#080A0F] flex items-center justify-center p-4">
                      <span className="text-xs font-mono text-[#DEDBC8]">
                        {card.tag}
                      </span>
                    </div>
                  )}

                  {/* Micro-badge inside image */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[9px] sm:text-[10px] font-mono text-slate-200">
                    {card.cadence}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#DEDBC8]">
                    {card.tag}
                  </span>
                  <span className="text-xs font-mono text-gray-500">
                    ({card.number})
                  </span>
                </div>
              </div>

              {/* Title & Description & Bullets */}
              <div className="py-4">
                <h3
                  className="text-lg sm:text-xl font-semibold tracking-tight mb-2 leading-snug"
                  style={{ color: '#E1E0CC' }}
                >
                  {card.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mb-4">
                  {card.description}
                </p>

                <ul className="space-y-2.5">
                  {card.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-gray-300">
                      <Check className="w-3.5 h-3.5 text-[#DEDBC8] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Action */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={onOpenBooking}
                  className="group/btn inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-[#E1E0CC] transition-colors cursor-pointer"
                >
                  <span>Discuss your content</span>
                  <div className="w-4 h-4 flex items-center justify-center -rotate-45 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200">
                    <ArrowRight className="w-3.5 h-3.5 text-[#DEDBC8]" />
                  </div>
                </button>

                <button
                  onClick={onOpenBooking}
                  className="text-[11px] font-semibold text-[#DEDBC8] hover:underline cursor-pointer"
                >
                  Book audit ↗
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* SECTION: Four Core Principles */}
        <div id="principles" className="pt-4 sm:pt-8">
          <div className="text-center mb-6 sm:mb-8">
            <span className="text-[10px] sm:text-[11px] font-mono text-[#DEDBC8] uppercase tracking-widest block mb-1">
              THE METHODOLOGY
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-normal" style={{ color: '#E1E0CC' }}>
              Four Core Principles
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {principles.map((p) => (
              <div
                key={p.number}
                className="app-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between h-38 sm:h-44 shadow-lg hover:border-[#DEDBC8]/40 transition-all group"
              >
                <div className="w-8 h-8 rounded-xl bg-[#DEDBC8]/10 border border-[#DEDBC8]/20 flex items-center justify-center text-[#DEDBC8] text-xs font-mono font-bold">
                  {p.number}
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-[#E1E0CC] group-hover:text-white transition-colors">
                    {p.title}
                  </h4>
                  <p className="text-[11px] text-gray-400 leading-snug mt-1 line-clamp-3">
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION: Frequently Asked Questions */}
        <div id="faq" className="pt-4 max-w-3xl mx-auto w-full">
          <div className="text-center mb-6 sm:mb-8">
            <span className="text-[10px] sm:text-[11px] font-mono text-[#DEDBC8] uppercase tracking-widest block mb-1">
              GOT QUESTIONS?
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-normal" style={{ color: '#E1E0CC' }}>
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-2.5">
            {FAQ_DATA.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl app-card transition-all duration-200 overflow-hidden ${
                    isOpen ? 'border-[#DEDBC8]/40 shadow-lg' : 'hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between text-xs sm:text-sm font-medium text-[#E1E0CC] cursor-pointer"
                  >
                    <span className="pr-4 leading-snug">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#DEDBC8] transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 text-xs text-gray-300 leading-relaxed border-t border-white/5 pt-3 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION: Final CTA */}
        <div className="pt-4 sm:pt-8">
          <div className="rounded-3xl app-card p-7 sm:p-12 text-center flex flex-col items-center relative overflow-hidden shadow-2xl">
            {/* Diffused blue/cream cloudy backlight glow */}
            <div className="w-80 h-28 bg-[#1f3154]/50 rounded-full filter blur-3xl absolute -bottom-8 left-1/2 -translate-x-1/2 pointer-events-none"></div>

            <span className="text-[10px] font-mono uppercase tracking-widest text-[#DEDBC8] mb-2">
              THE NEXT STEP
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal mb-3" style={{ color: '#E1E0CC' }}>
              Let's build content that holds attention.
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 max-w-sm mb-7 leading-relaxed">
              Book a quick 15-minute call. We'll understand your content, your metrics, and calculate your retention lift.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto relative z-10">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#DEDBC8] text-black font-semibold text-xs sm:text-sm rounded-full shadow-xl hover:bg-[#eae8d8] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Join the meeting</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

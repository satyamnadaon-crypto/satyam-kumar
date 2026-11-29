import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { APEX_LOGO_SRC } from '../../data/content';

interface PrismaHeroProps {
  onJoinClick: () => void;
  onExploreClick?: () => void;
}

export const PrismaHero: React.FC<PrismaHeroProps> = ({ onJoinClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const navItems = [
    { label: 'What We Do', href: '#services' },
    { label: 'Principles', href: '#principles' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleNavScroll = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-[92vh] sm:min-h-screen w-full p-2.5 sm:p-4 md:p-6 relative flex flex-col box-border">
      {/* Outer rounded frame with video & overlays */}
      <div className="relative w-full flex-1 rounded-3xl sm:rounded-[2rem] overflow-hidden bg-[#0A0D14] flex flex-col justify-between border border-white/10 shadow-2xl">
        {/* Background Video */}
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Noise overlay */}
        <div className="absolute inset-0 noise-overlay opacity-[0.65] mix-blend-overlay pointer-events-none z-10" />

        {/* Gradient overlay for moody, cloudy cinematic transition */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-[#07090D] pointer-events-none z-10" />

        {/* Soft diffused cloud light at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#07090D] via-[#0D1525]/70 to-transparent pointer-events-none z-10" />

        {/* Top Header / Hanging Navbar */}
        <header className="relative z-30 pt-3 px-3 sm:px-6 w-full flex items-center justify-between">
          {/* Brand Monogram Logo */}
          <div className="flex items-center gap-2.5">
            <a
              href="#"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-black/80 border border-white/15 flex items-center justify-center p-1.5 shadow-xl backdrop-blur-xl active:scale-95 transition-transform"
              aria-label="Home"
            >
              {!logoError ? (
                <img
                  src={APEX_LOGO_SRC}
                  alt="Logo"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-cover rounded-xl"
                />
              ) : (
                <span className="font-bold text-sm text-[#DEDBC8]">✦</span>
              )}
            </a>
            <div className="hidden xs:flex flex-col">
              <span className="text-xs font-bold tracking-tight text-white leading-none">
                STUDIO
              </span>
              <span className="text-[9px] font-mono text-[#DEDBC8] uppercase tracking-wider">
                VISUAL ARM
              </span>
            </div>
          </div>

          {/* Desktop Hanging Pill Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 bg-black/85 backdrop-blur-xl border border-white/10 rounded-full px-6 py-2 shadow-2xl">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavScroll(item.href)}
                className="text-xs font-medium text-slate-300 hover:text-[#E1E0CC] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Right Controls: Status Pill + Menu Button */}
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-full bg-black/80 border border-white/10 backdrop-blur-xl flex items-center gap-2 shadow-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="text-[10px] sm:text-xs font-mono font-medium text-slate-200">
                Q2 Open
              </span>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-2xl bg-black/80 border border-white/10 backdrop-blur-xl flex items-center justify-center text-slate-200 active:scale-95 transition-transform cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-x-4 top-18 z-50 bg-[#0C1019]/95 border border-white/15 backdrop-blur-2xl rounded-3xl p-5 shadow-2xl flex flex-col gap-3 animate-in fade-in duration-200">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavScroll(item.href)}
                className="text-left text-sm font-medium text-slate-200 hover:text-[#E1E0CC] py-2 px-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onJoinClick();
                }}
                className="w-full py-3 bg-[#DEDBC8] text-black font-semibold text-xs rounded-xl shadow-lg cursor-pointer"
              >
                Join the meeting
              </button>
            </div>
          </div>
        )}

        {/* Bottom Hero Content: Clean, Spacious, and without the apex word */}
        <div className="relative z-20 p-5 sm:p-8 md:p-12 lg:p-14 pb-8 sm:pb-12 flex flex-col justify-end">
          <div className="max-w-3xl flex flex-col gap-4 sm:gap-6">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-[11px] uppercase tracking-wider text-[#DEDBC8] backdrop-blur-md w-fit"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8]"></span>
              VISUAL PARTNERS
            </motion.div>

            {/* Small description text as it was before */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm md:text-base leading-relaxed font-normal text-slate-300 max-w-md"
            >
              We turn insight, numbers, and story into content built to hold attention.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2"
            >
              {/* Primary Button */}
              <button
                onClick={onJoinClick}
                className="group inline-flex items-center justify-between sm:justify-start gap-3 bg-[#DEDBC8] text-black rounded-full pl-6 pr-2 py-2 font-semibold text-xs sm:text-sm shadow-xl transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <span className="tracking-tight text-black">Join the meeting</span>
                <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <ArrowRight className="w-4 h-4 text-[#DEDBC8]" />
                </div>
              </button>

              {/* Secondary Button */}
              <button
                onClick={() => {
                  const el = document.querySelector('#services');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-[#E1E0CC] font-medium text-xs sm:text-sm border border-white/10 backdrop-blur-md transition-all active:scale-95 cursor-pointer"
              >
                <span>Explore Services</span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

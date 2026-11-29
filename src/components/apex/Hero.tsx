import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  APEX_LOGO_SRC,
  CAL_BOOKING_URL,
  DRIVE_SHOWCASE_URL,
} from '../../data/content';
import { MagneticWrapper } from './MagneticWrapper';

// Import bundled assets through Vite for 100% reliable loading across mobile, iframes, and proxies
import heroBrightImage from '../../assets/images/hero_bright_white_clouds.webp';
import heroBrightImageJpg from '../../assets/images/hero_bright_white_clouds.jpg';
import heroBrightVideo from '../../assets/videos/hero_video_bright.mp4';

export const Hero: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setVideoLoaded(true))
          .catch(() => {
            const handleTouch = () => {
              video.play().then(() => setVideoLoaded(true)).catch(() => {});
              window.removeEventListener('touchstart', handleTouch);
              window.removeEventListener('scroll', handleTouch);
            };
            window.addEventListener('touchstart', handleTouch, { passive: true });
            window.addEventListener('scroll', handleTouch, { passive: true });
          });
      }
    }
  }, []);

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <section className="min-h-[560px] h-[76vh] max-h-[660px] md:h-auto md:min-h-screen w-full p-2 sm:p-4 md:p-6 relative flex flex-col box-border">
      {/* Outer rounded frame with wide cinematic composition preserved on both mobile and laptop */}
      <div className="relative w-full flex-1 rounded-3xl sm:rounded-[2rem] overflow-hidden bg-[#0A0E17] flex flex-col justify-between border border-white/10 shadow-2xl">
        
        {/* Layer 1: Instant High-Definition 2K Visual with luminous white clouds & brightened shadows */}
        <picture className="absolute inset-0 w-full h-full pointer-events-none">
          <source srcSet={heroBrightImage} type="image/webp" />
          <img
            src={heroBrightImageJpg}
            alt="Apex Media Workspace"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-[42%_20%] md:object-center pointer-events-none filter contrast-[1.05] brightness-[1.08]"
          />
        </picture>

        {/* Layer 2: Animated Video with luminous white clouds, brightened twilight, and moving hands */}
        <video
          ref={videoRef}
          src={heroBrightVideo}
          poster={heroBrightImageJpg}
          autoPlay
          loop
          muted
          playsInline
          onPlaying={() => setVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover object-[42%_20%] md:object-center pointer-events-none filter contrast-[1.05] brightness-[1.08] transition-opacity duration-700 ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Layer 3: Minimal, clean gradient overlay: soft and bright, leaves clouds white and scene illuminated */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/45 pointer-events-none z-10" />

        {/* Soft diffused bottom shadow for crystal-clear button and text readability */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/70 via-black/25 to-transparent pointer-events-none z-10" />

        {/* Top Header inside Hero Frame */}
        <header className="relative z-30 pt-3 px-3.5 sm:px-8 w-full flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 active:scale-95 transition-transform">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[12px] bg-[#15181D]/90 border border-white/15 flex items-center justify-center p-1 shadow-xl backdrop-blur-xl overflow-hidden">
              {!logoError ? (
                <img
                  src={APEX_LOGO_SRC}
                  alt="Apex Media"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-cover rounded-[10px]"
                />
              ) : (
                <span className="font-bold text-sm text-[#EDEFF2]">A</span>
              )}
            </div>
            <span className="font-headline font-bold text-sm sm:text-lg text-[#EDEFF2] tracking-tight">
              Apex Media
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 bg-[#15181D]/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-2 shadow-2xl">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium text-[#8B93A1] hover:text-[#EDEFF2] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Button: Book a Call */}
          <div className="hidden md:flex items-center gap-3">
            <MagneticWrapper strength={0.25}>
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#EDEFF2] hover:bg-white text-[#0B0D10] text-xs font-semibold px-5 py-2.5 rounded-full transition-all active:scale-95 shadow-md cursor-pointer"
              >
                <span>Book a Call</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </MagneticWrapper>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 rounded-[12px] bg-[#15181D]/90 border border-white/15 backdrop-blur-xl flex items-center justify-center text-[#EDEFF2] active:scale-95 transition-transform"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </header>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-x-4 top-16 z-50 bg-[#15181D]/95 border border-white/15 backdrop-blur-2xl rounded-3xl p-5 shadow-2xl flex flex-col gap-3 animate-in fade-in duration-200">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-[#8B93A1] hover:text-[#EDEFF2] py-2 px-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-2 border-t border-white/10">
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#EDEFF2] text-[#0B0D10] font-semibold text-xs py-3 rounded-full shadow-lg"
              >
                <span>Book a Call</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Bottom Hero Content: Elegantly anchored in the lower zone so person & white clouds remain visible like on laptop */}
        <div className="relative z-20 p-4 sm:p-8 md:p-12 lg:p-14 pb-5 sm:pb-12 flex flex-col justify-end text-left items-start">
          <div className="max-w-xl flex flex-col items-start text-left gap-2.5 sm:gap-4">
            {/* Subtle pill indicator */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-white/[0.12] border border-white/20 text-[11px] sm:text-xs font-medium text-[#EDEFF2] backdrop-blur-md shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              <span>Apex Media</span>
            </div>

            {/* Headline: Clean and well-proportioned with subtle shadow for crisp contrast */}
            <h1 className="font-headline font-bold text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-[#EDEFF2] leading-[1.15] tracking-tight text-left drop-shadow-md">
              Visual partners for founders &amp; creators.
            </h1>

            {/* Body: Bright, clear, 100% legible on mobile */}
            <p className="text-xs sm:text-base md:text-lg text-white/95 leading-relaxed font-normal text-left max-w-lg drop-shadow-sm">
              We turn insight, numbers, and story into content built to hold attention.
            </p>

            {/* Buttons on the Left Side */}
            <div className="flex flex-row items-center gap-2.5 sm:gap-3 pt-1.5 sm:pt-2 w-full sm:w-auto">
              {/* Primary Button */}
              <MagneticWrapper strength={0.3} className="flex-1 sm:flex-none">
                <a
                  href={CAL_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[#EDEFF2] hover:bg-white text-[#0B0D10] font-semibold text-xs sm:text-sm px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full transition-all active:scale-95 shadow-xl cursor-pointer"
                >
                  <span>Book a Call</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0B0D10]" />
                </a>
              </MagneticWrapper>

              {/* Secondary Button */}
              <MagneticWrapper strength={0.3} className="flex-1 sm:flex-none">
                <a
                  href={DRIVE_SHOWCASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-white/15 hover:bg-white/20 text-[#EDEFF2] border border-white/20 font-medium text-xs sm:text-sm px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full transition-all active:scale-95 backdrop-blur-md cursor-pointer"
                >
                  <span>See Our Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#EDEFF2]" />
                </a>
              </MagneticWrapper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

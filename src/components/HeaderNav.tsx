import React, { useState } from 'react';
import { APEX_LOGO_SRC, CAL_BOOKING_URL } from '../data/content';
import { X, Menu } from 'lucide-react';

interface HeaderNavProps {
  onOpenBooking: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(true);

  const navLinks = [
    { label: 'What We Do', href: '#services' },
    { label: 'Four Principles', href: '#principles' },
    { label: 'Selected Work', href: '#work' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Frequently Asked', href: '#faq' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-2 z-50 flex items-center justify-between py-2 px-1 mb-4" data-purpose="top-navigation">
        {/* Brand Monogram Pill Button */}
        <a
          href="#"
          aria-label="Apex Media Home"
          className="w-12 h-12 rounded-2xl bg-[#0F131C]/90 border border-white/10 flex items-center justify-center p-1.5 shadow-lg active:scale-95 transition-transform backdrop-blur-xl overflow-hidden group"
        >
          {logoLoaded ? (
            <img
              src={APEX_LOGO_SRC}
              alt="Apex Logo"
              onError={() => setLogoLoaded(false)}
              className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center font-display font-bold text-white text-base">
              A
            </div>
          )}
        </a>

        {/* Compact Floating Status Indicator Pill */}
        <div className="px-3.5 py-1.5 rounded-full bg-[#0F131C]/90 border border-white/10 flex items-center gap-2 shadow-sm backdrop-blur-xl">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          <span className="text-xs font-medium text-slate-300">● Q2 Production Open</span>
        </div>

        {/* Sleek Hamburger Menu Pill Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="w-12 h-12 rounded-2xl bg-[#0F131C]/90 border border-white/10 flex flex-col items-center justify-center gap-1.5 shadow-lg active:scale-95 transition-transform backdrop-blur-xl"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5 text-white" />
          ) : (
            <>
              <span className="w-5 h-[2px] bg-white rounded-full transition-all"></span>
              <span className="w-5 h-[2px] bg-white rounded-full transition-all"></span>
            </>
          )}
        </button>
      </header>

      {/* Slide-out Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-20 z-50 bg-[#0B0E17]/95 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-3 text-base font-medium">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="text-left text-slate-200 hover:text-white py-2 px-2 rounded-xl hover:bg-white/5 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full text-center py-3 bg-white text-black font-semibold rounded-xl active:scale-[0.98] transition-transform hover:bg-slate-100 shadow-md"
              >
                Book a Call
              </button>
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-center text-slate-400 hover:text-blue-400 transition-colors"
              >
                Open directly on Cal.com ↗
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

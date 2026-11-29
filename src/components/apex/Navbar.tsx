import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { APEX_LOGO_SRC, CAL_BOOKING_URL } from '../../data/content';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 md:px-8 py-3.5 backdrop-blur-xl bg-[#0B0D10]/85 border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 active:scale-95 transition-transform">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[12px] bg-[#15181D] border border-white/10 flex items-center justify-center p-1 shadow-md overflow-hidden">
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
          <span className="font-headline font-bold text-base sm:text-lg text-[#EDEFF2] tracking-tight">
            Apex Media
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-normal text-[#8B93A1] hover:text-[#EDEFF2] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Button: Book a Call */}
        <div className="hidden md:flex items-center">
          <a
            href={CAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#EDEFF2] hover:bg-white text-[#0B0D10] text-xs font-semibold px-5 py-2.5 rounded-full transition-all active:scale-95 shadow-md"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden w-10 h-10 rounded-[14px] bg-[#15181D] border border-white/10 flex items-center justify-center text-[#EDEFF2] active:scale-95 transition-transform"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 p-4 rounded-[20px] bg-[#15181D] border border-white/10 shadow-2xl flex flex-col gap-3 animate-in fade-in duration-200">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-[#8B93A1] hover:text-[#EDEFF2] py-2 px-3 rounded-[12px] hover:bg-white/5 transition-colors"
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
              className="w-full inline-flex items-center justify-center gap-1.5 bg-[#EDEFF2] hover:bg-white text-[#0B0D10] text-xs font-semibold py-3 rounded-full shadow-md"
            >
              <span>Book a Call</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

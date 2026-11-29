import React, { useState } from 'react';
import {
  FOOTER_LOGO_SRC,
  INSTAGRAM_URL,
  TWITTER_URL,
  LINKEDIN_URL,
  CONTACT_EMAIL,
} from '../../data/content';
import { Check } from 'lucide-react';

interface PrismaFooterProps {
  onOpenBooking: () => void;
}

export const PrismaFooter: React.FC<PrismaFooterProps> = ({
  onOpenBooking,
}) => {
  const [logoError, setLogoError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer id="contact" className="bg-black py-16 px-4 md:px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#141414] border border-white/10 overflow-hidden flex items-center justify-center p-1">
              {!logoError ? (
                <img
                  src={FOOTER_LOGO_SRC}
                  alt="Apex Logo"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-full rounded-lg bg-[#DEDBC8] flex items-center justify-center text-black font-bold text-xs">
                  A
                </div>
              )}
            </div>
            <div>
              <h3 className="text-xl font-medium tracking-tight" style={{ color: '#E1E0CC' }}>
                Apex Media
              </h3>
              <span className="text-[10px] font-mono text-[#DEDBC8] uppercase tracking-wider block">
                VISUAL PARTNERS
              </span>
            </div>
          </div>

          <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
            Turning insight, numbers, and story into content built to hold attention.
          </p>
        </div>

        {/* Navigation & Action Links */}
        <div className="flex flex-wrap items-center gap-5 sm:gap-7 text-xs text-gray-400">
          <a href="#services" className="hover:text-[#E1E0CC] transition-colors">
            Services
          </a>
          <a href="#principles" className="hover:text-[#E1E0CC] transition-colors">
            Principles
          </a>
          <a href="#faq" className="hover:text-[#E1E0CC] transition-colors">
            FAQ
          </a>
          <button
            onClick={handleCopyEmail}
            className="hover:text-[#E1E0CC] transition-colors inline-flex items-center gap-1 cursor-pointer"
            title="Click to copy contact email"
          >
            {copied ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <Check className="w-3 h-3" /> Copied!
              </span>
            ) : (
              <span>Contact</span>
            )}
          </button>

          {/* Social Icons */}
          <div className="flex items-center gap-2 pl-2 border-l border-white/10">
            {/* X (Twitter) */}
            <a
              href={TWITTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X Profile"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.6 1.6 0 0 0 1.6-1.6c0-.88-.72-1.6-1.6-1.6-.89 0-1.61.72-1.61 1.6 0 .88.72 1.6 1.61 1.6m1.4 9.74v-8.37H5.06v8.37z"></path>
              </svg>
            </a>

            {/* Instagram */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-pink-400 transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
              </svg>
            </a>
          </div>

          <button
            onClick={onOpenBooking}
            className="px-5 py-2.5 bg-[#DEDBC8] text-black font-semibold rounded-full hover:bg-[#eae8d8] transition-all cursor-pointer shadow"
          >
            Join the meeting
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-500">
        <div>© 2026 Apex Media. All rights reserved. Crafted for high-growth visionaries.</div>
        <div className="font-mono text-[10px] text-gray-400">
          ENGINEERED FOR HOLD RATE • BUILT FOR PRESTIGE
        </div>
      </div>
    </footer>
  );
};

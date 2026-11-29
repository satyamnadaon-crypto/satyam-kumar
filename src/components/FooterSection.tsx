import React, { useState } from 'react';
import {
  FOOTER_LOGO_SRC,
  INSTAGRAM_URL,
  TWITTER_URL,
  LINKEDIN_URL,
  CONTACT_EMAIL,
} from '../data/content';
import { Check, Copy } from 'lucide-react';

interface FooterSectionProps {
  onOpenBooking: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenBooking }) => {
  const [logoLoaded, setLogoLoaded] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer
      className="rounded-[30px] glass-card p-6 flex flex-col gap-6 shadow-2xl relative overflow-hidden"
      data-purpose="site-footer"
    >
      {/* Top row: Monogram Logo & Social Icons */}
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#0F131C] border border-white/10 overflow-hidden flex items-center justify-center p-1">
              {logoLoaded ? (
                <img
                  src={FOOTER_LOGO_SRC}
                  alt="Apex Logo"
                  onError={() => setLogoLoaded(false)}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-full rounded-lg bg-blue-600 flex items-center justify-center font-display font-bold text-xs text-white">
                  A
                </div>
              )}
            </div>
            <span className="text-xl font-bold tracking-tight text-white font-display">
              Apex Media
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-[240px] leading-relaxed">
            Apex Media — Visual partners for companies, startups, founders &amp; creators.
          </p>
        </div>

        {/* Social Buttons (X, LinkedIn, Instagram) */}
        <div className="flex items-center gap-2">
          {/* X Profile */}
          <a
            aria-label="X Profile"
            className="w-9 h-9 rounded-xl bg-[#111624]/80 border border-white/10 flex items-center justify-center text-xs text-slate-300 hover:text-white hover:border-blue-500/40 transition-all active:scale-95"
            href={TWITTER_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
            </svg>
          </a>

          {/* LinkedIn Profile */}
          <a
            aria-label="LinkedIn Profile"
            className="w-9 h-9 rounded-xl bg-[#111624]/80 border border-white/10 flex items-center justify-center text-xs text-slate-300 hover:text-white hover:border-blue-500/40 transition-all active:scale-95"
            href={LINKEDIN_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.6 1.6 0 0 0 1.6-1.6c0-.88-.72-1.6-1.6-1.6-.89 0-1.61.72-1.61 1.6 0 .88.72 1.6 1.61 1.6m1.4 9.74v-8.37H5.06v8.37z"></path>
            </svg>
          </a>

          {/* Instagram Profile */}
          <a
            aria-label="Instagram Profile"
            className="w-9 h-9 rounded-xl bg-[#111624]/80 border border-white/10 flex items-center justify-center text-xs text-slate-300 hover:text-white hover:border-pink-500/40 transition-all active:scale-95"
            href={INSTAGRAM_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
            </svg>
          </a>
        </div>
      </div>

      {/* Navigation Links and Book a Call Pill */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs">
        <div className="flex items-center gap-4">
          <a className="text-slate-400 hover:text-white transition-colors" href="#services">
            Services
          </a>
          <a className="text-slate-400 hover:text-white transition-colors" href="#work">
            Work
          </a>
          <button
            onClick={handleCopyEmail}
            className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
            title="Click to copy contact email"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400 font-medium">Copied!</span>
              </>
            ) : (
              <span>Contact</span>
            )}
          </button>
        </div>
        <button
          onClick={onOpenBooking}
          className="px-4 py-2 bg-white text-black font-semibold text-xs rounded-full active:scale-95 transition-transform hover:bg-slate-100 cursor-pointer"
        >
          Book a Call
        </button>
      </div>

      {/* Bottom Copyright */}
      <div className="text-[11px] text-slate-500 text-center pt-2">
        © 2026 Apex Media. All rights reserved. Crafted for high-growth visionaries.
      </div>
    </footer>
  );
};

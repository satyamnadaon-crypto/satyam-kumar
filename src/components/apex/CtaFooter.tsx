import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Hls from "hls.js";
import { INSTAGRAM_URL, LINKEDIN_URL, TWITTER_URL, CAL_BOOKING_URL, DRIVE_SHOWCASE_URL } from "../../data/content";
import { MagneticWrapper } from "./MagneticWrapper";

const CtaFooter: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const src = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => hls.destroy();
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    }
  }, []);

  return (
    <section className="relative py-28 sm:py-36 px-6 md:px-16 lg:px-24 text-center overflow-hidden bg-[#07090D]">
      {/* Background HLS Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-45 mix-blend-screen"
      />

      {/* Multi-layered Atmospheric Aurora Color Effect */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        {/* Core radial horizon wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 50% 42%, rgba(61, 107, 255, 0.22) 0%, rgba(99, 102, 241, 0.14) 38%, rgba(14, 165, 233, 0.08) 62%, transparent 85%)",
          }}
        />

        {/* Animated sky-blue luminous orb (left) */}
        <motion.div
          animate={{
            opacity: [0.45, 0.75, 0.45],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[14%] left-[12%] sm:left-[20%] w-[320px] sm:w-[460px] h-[240px] sm:h-[320px] rounded-full bg-sky-500/20 blur-[110px]"
        />

        {/* Animated indigo-violet luminous orb (right) */}
        <motion.div
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [1.05, 0.96, 1.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[18%] right-[10%] sm:right-[18%] w-[340px] sm:w-[480px] h-[260px] sm:h-[340px] rounded-full bg-indigo-500/25 blur-[120px]"
        />

        {/* Soft cobalt-violet floor spotlight behind CTA buttons */}
        <div className="absolute bottom-[22%] left-1/2 -translate-x-1/2 w-[520px] max-w-[90vw] h-[180px] rounded-full bg-gradient-to-r from-sky-500/20 via-[#3D6BFF]/25 to-purple-500/20 blur-[90px]" />
      </div>

      {/* Top fade blending seamlessly into previous section */}
      <div
        className="absolute top-0 left-0 right-0 z-[2] pointer-events-none"
        style={{ height: "180px", background: "linear-gradient(to bottom, #07090D, transparent)" }}
      />
      {/* Bottom fade grounding the footer */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[2] pointer-events-none"
        style={{ height: "160px", background: "linear-gradient(to top, #07090D 15%, transparent)" }}
      />

      {/* Content */}
      <div className="relative z-10">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white tracking-tight leading-[0.88] max-w-3xl mx-auto mb-5 drop-shadow-[0_4px_24px_rgba(56,189,248,0.18)]">
          Let&apos;s build content that{" "}
          <span className="bg-gradient-to-r from-sky-200 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
            holds attention.
          </span>
        </h2>
        <p className="text-slate-300/80 font-body font-light text-sm md:text-base max-w-xl mx-auto mb-9">
          Book a free strategy call. See what AI&#8209;powered design can do. No commitment, no pressure. Just possibilities.
        </p>
        <div className="flex items-center justify-center gap-5 sm:gap-6 flex-wrap">
          <MagneticWrapper strength={0.35}>
            <a
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium text-white flex items-center gap-2 border border-sky-400/25 hover:border-sky-300/60 hover:bg-sky-500/15 hover:shadow-[0_0_28px_rgba(56,189,248,0.32)] transition-all font-body cursor-pointer shadow-lg"
            >
              Book a Call
              <ArrowUpRight className="h-5 w-5 text-sky-300" />
            </a>
          </MagneticWrapper>
          <MagneticWrapper strength={0.35}>
            <a
              href={DRIVE_SHOWCASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-white via-sky-50 to-indigo-50 text-black rounded-full px-6 py-3 text-sm font-medium flex items-center gap-2 hover:from-sky-100 hover:to-indigo-100 hover:shadow-[0_0_28px_rgba(99,102,241,0.35)] transition-all font-body cursor-pointer shadow-lg"
            >
              View Pricing
              <ArrowUpRight className="h-4 w-4 text-indigo-700" />
            </a>
          </MagneticWrapper>
        </div>

        {/* Minimal Footer Bar with luminous gradient divider & Social Icons */}
        <div className="mt-28 sm:mt-32 relative">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-sky-400/35 to-transparent mb-8" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-slate-400/75 font-body font-light text-xs">
              &copy; 2026 Apex Media. All rights reserved.
            </p>

            <div className="flex items-center gap-6 flex-wrap justify-center">
              <a href="#services" className="text-slate-400/80 hover:text-sky-300 font-body font-light text-xs transition-colors">
                Services
              </a>
              <a href="#work" className="text-slate-400/80 hover:text-sky-300 font-body font-light text-xs transition-colors">
                Work
              </a>
              <a href="mailto:contact@apexmedia.co" className="text-slate-400/80 hover:text-sky-300 font-body font-light text-xs transition-colors">
                Contact
              </a>

              {/* 3 Clickable Social Icons that open Twitter/X, LinkedIn, and Instagram */}
              <div className="flex items-center gap-3 pl-4 border-l border-white/15">
                {/* Twitter / X */}
                <MagneticWrapper strength={0.4}>
                  <a
                    href={TWITTER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter / X"
                    title="Open Twitter / X"
                    className="w-8 h-8 rounded-full bg-white/[0.07] hover:bg-sky-500/20 border border-white/15 hover:border-sky-400/50 flex items-center justify-center text-white/75 hover:text-sky-300 hover:shadow-[0_0_16px_rgba(56,189,248,0.3)] transition-all active:scale-95 cursor-pointer shadow-sm"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                    </svg>
                  </a>
                </MagneticWrapper>

                {/* LinkedIn */}
                <MagneticWrapper strength={0.4}>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="Open LinkedIn"
                    className="w-8 h-8 rounded-full bg-white/[0.07] hover:bg-indigo-500/25 border border-white/15 hover:border-indigo-400/50 flex items-center justify-center text-white/75 hover:text-indigo-300 hover:shadow-[0_0_16px_rgba(99,102,241,0.35)] transition-all active:scale-95 cursor-pointer shadow-sm"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.6 1.6 0 0 0 1.6-1.6c0-.88-.72-1.6-1.6-1.6-.89 0-1.61.72-1.61 1.6 0 .88.72 1.6 1.61 1.6m1.4 9.74v-8.37H5.06v8.37z"></path>
                    </svg>
                  </a>
                </MagneticWrapper>

                {/* Instagram */}
                <MagneticWrapper strength={0.4}>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Open Instagram"
                    className="w-8 h-8 rounded-full bg-white/[0.07] hover:bg-purple-500/25 border border-white/15 hover:border-purple-400/50 flex items-center justify-center text-white/75 hover:text-purple-300 hover:shadow-[0_0_16px_rgba(168,85,247,0.35)] transition-all active:scale-95 cursor-pointer shadow-sm"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                    </svg>
                  </a>
                </MagneticWrapper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaFooter;

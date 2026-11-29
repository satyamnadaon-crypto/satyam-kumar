/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Hero } from './components/apex/Hero';
import { Services } from './components/apex/Services';
import { WorkPanel } from './components/apex/WorkPanel';
import { TestimonialsPanel } from './components/apex/TestimonialsPanel';
import { FaqSection } from './components/apex/FaqSection';
import CtaFooter from './components/apex/CtaFooter';

// Luxury scroll-triggered animation variant with smooth cubic-bezier easing
const luxurySectionVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 36,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function App() {
  return (
    <div className="cloudy-bg min-h-screen text-[#8B93A1] selection:bg-white selection:text-black relative overflow-x-hidden">
      {/* Lightweight subtle atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[8%] left-[10%] w-[500px] h-[350px] bg-[#121c2e]/40 rounded-full filter blur-[90px]" />
        <div className="absolute top-[45%] right-[10%] w-[550px] h-[400px] bg-[#101928]/35 rounded-full filter blur-[95px]" />
        <div className="absolute bottom-[12%] left-[15%] w-[600px] h-[400px] bg-[#131f32]/40 rounded-full filter blur-[100px]" />
      </div>

      {/* Main Content Layout with Framer Motion scroll animations */}
      <div className="relative z-10 flex flex-col gap-6 sm:gap-10">
        {/* Hero Section with smooth entrance animation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <Hero />
        </motion.div>

        {/* Services — "What We Do" Interactive Bento Grid with Mouse-Tracking Spotlights */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={luxurySectionVariants}
        >
          <Services />
        </motion.div>

        {/* Work — "Selected Work" */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={luxurySectionVariants}
        >
          <WorkPanel />
        </motion.div>

        {/* Testimonials — "What Our Clients Say" */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={luxurySectionVariants}
        >
          <TestimonialsPanel />
        </motion.div>

        {/* FAQ Section with fluid accordion and luminous aura */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={luxurySectionVariants}
        >
          <FaqSection />
        </motion.div>

        {/* Cinematic CTA & Footer */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={luxurySectionVariants}
        >
          <CtaFooter />
        </motion.div>
      </div>
    </div>
  );
}

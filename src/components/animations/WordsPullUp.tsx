import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  delay?: number;
}

export const WordsPullUp: React.FC<WordsPullUpProps> = ({
  text,
  className = '',
  showAsterisk = false,
  delay = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-20px' });
  const words = text.split(' ');

  return (
    <div
      ref={containerRef}
      className={`inline-flex flex-wrap items-baseline ${className}`}
      style={{ color: '#E1E0CC' }}
    >
      {words.map((word, index) => {
        const isLastWord = index === words.length - 1;
        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden pb-2 mr-[0.25em] last:mr-0"
          >
            <motion.span
              className="inline-block relative"
              initial={{ y: 24, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
              transition={{
                duration: 0.7,
                delay: delay + index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
              {isLastWord && showAsterisk && (
                <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em] font-normal leading-none select-none text-[#E1E0CC]">
                  *
                </span>
              )}
            </motion.span>
          </span>
        );
      })}
    </div>
  );
};

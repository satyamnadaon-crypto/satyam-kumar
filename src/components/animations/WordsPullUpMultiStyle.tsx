import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export interface TextSegment {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[];
  className?: string;
  delay?: number;
}

export const WordsPullUpMultiStyle: React.FC<WordsPullUpMultiStyleProps> = ({
  segments,
  className = '',
  delay = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-20px' });

  // Flatten segments into an array of words with their respective styles
  const allWords = segments.flatMap((segment) => {
    const words = segment.text.trim().split(/\s+/);
    return words.map((word) => ({
      word,
      className: segment.className,
      style: segment.style,
    }));
  });

  return (
    <div
      ref={containerRef}
      className={`inline-flex flex-wrap justify-center items-center text-center ${className}`}
    >
      {allWords.map((item, index) => (
        <span
          key={`${item.word}-${index}`}
          className="inline-block overflow-hidden py-1 mr-[0.28em] last:mr-0"
        >
          <motion.span
            className={`inline-block ${item.className || ''}`}
            style={item.style}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{
              duration: 0.65,
              delay: delay + index * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {item.word}
          </motion.span>
        </span>
      ))}
    </div>
  );
};

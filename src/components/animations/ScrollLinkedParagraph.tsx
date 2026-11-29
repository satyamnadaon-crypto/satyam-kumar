import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedLetterProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const AnimatedLetter: React.FC<AnimatedLetterProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
};

interface ScrollLinkedParagraphProps {
  text: string;
  className?: string;
}

export const ScrollLinkedParagraph: React.FC<ScrollLinkedParagraphProps> = ({
  text,
  className = '',
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const totalChars = text.length;

  return (
    <p
      ref={containerRef}
      className={`leading-relaxed select-none ${className}`}
      style={{ color: '#DEDBC8' }}
    >
      {text.split('').map((char, index) => {
        const charProgress = index / totalChars;
        const startRange = Math.max(0, charProgress - 0.1);
        const endRange = Math.min(1, charProgress + 0.05);

        return (
          <AnimatedLetter
            key={index}
            char={char}
            progress={scrollYProgress}
            range={[startRange, endRange]}
          />
        );
      })}
    </p>
  );
};

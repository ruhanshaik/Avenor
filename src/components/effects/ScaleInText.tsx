'use client';

import { motion } from "framer-motion";

interface ScaleInTextProps {
  text: string;
  className?: string;
}

export const ScaleInText = ({ text, className = "text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]" }: ScaleInTextProps) => {
  const lines = text.split('\n');
  
  return (
    <div className={className}>
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="inline">
          {line.split('').map((char, charIndex) => (
            <motion.span
              key={`${lineIndex}-${charIndex}`}
              initial={{
                scale: 0,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              transition={{
                delay: (lineIndex * line.length + charIndex) * 0.04,
                type: 'spring',
                stiffness: 150,
                damping: 10,
              }}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
          {lineIndex < lines.length - 1 && <br />}
        </div>
      ))}
    </div>
  );
};

export default ScaleInText;

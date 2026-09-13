import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const ParallaxBanquetLayer: React.FC = () => {
  const { scrollY } = useScroll();

  // Different parallax speeds for depth
  const y1 = useTransform(scrollY, [0, 3000], [0, 450]);
  const y2 = useTransform(scrollY, [0, 3000], [0, -350]);
  const y3 = useTransform(scrollY, [0, 3000], [0, 600]);
  const y4 = useTransform(scrollY, [0, 3000], [0, -500]);
  const rotate1 = useTransform(scrollY, [0, 3000], [0, 180]);
  const rotate2 = useTransform(scrollY, [0, 3000], [0, -140]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating Golden Crystal 1 (Top Left) */}
      <motion.div
        style={{ y: y1, rotate: rotate1 }}
        className="absolute top-[18%] left-[4%] opacity-25 w-24 h-24"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-amber-500">
          <polygon
            points="50,10 90,50 50,90 10,50"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />
          <polygon points="50,25 75,50 50,75 25,50" stroke="currentColor" strokeWidth="1" />
          <circle cx="50" cy="50" r="3" fill="currentColor" />
        </svg>
      </motion.div>

      {/* Floating Wireframe Cloche (Mid Right) */}
      <motion.div
        style={{ y: y2, rotate: rotate2 }}
        className="absolute top-[35%] right-[5%] opacity-20 w-32 h-32"
      >
        <svg viewBox="0 0 120 100" fill="none" className="w-full h-full text-amber-400">
          <path
            d="M20 70 C20 30, 40 25, 60 25 C80 25, 100 30, 100 70 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse cx="60" cy="72" rx="46" ry="6" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="22" r="4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </motion.div>

      {/* Floating Champagne Flute (Lower Left) */}
      <motion.div
        style={{ y: y3 }}
        className="absolute top-[58%] left-[8%] opacity-20 w-28 h-28"
      >
        <svg viewBox="0 0 100 120" fill="none" className="w-full h-full text-amber-400">
          <path
            d="M40 20 L42 60 Q46 76 54 78 L54 102 L48 102 L48 104 L60 104 L60 102 L54 102 L54 78 Q62 76 66 60 L68 20 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line x1="42" y1="36" x2="66" y2="36" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
      </motion.div>

      {/* Floating Concentric Ring Astrolabe (Lower Right) */}
      <motion.div
        style={{ y: y4, rotate: rotate1 }}
        className="absolute top-[75%] right-[7%] opacity-25 w-40 h-40"
      >
        <svg viewBox="0 0 140 140" fill="none" className="w-full h-full text-amber-500">
          <circle cx="70" cy="70" r="58" stroke="currentColor" strokeWidth="1" strokeDasharray="6 4" />
          <circle cx="70" cy="70" r="44" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="70" cy="70" r="28" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="12" y1="70" x2="128" y2="70" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
          <line x1="70" y1="12" x2="70" y2="128" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
        </svg>
      </motion.div>

      {/* Sweeping Light Ray Beam */}
      <motion.div
        animate={{
          x: ['-20%', '120%'],
          opacity: [0, 0.4, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -left-1/4 w-[600px] h-[2px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent rotate-45 pointer-events-none"
      />
    </div>
  );
};

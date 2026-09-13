import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface MorphStage {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  detail: string;
  metricLabel: string;
  metricValue: string;
}

export const BANQUET_MORPH_STAGES: MorphStage[] = [
  {
    id: 0,
    tag: 'STAGE 01 • THE BALLROOM',
    title: 'Architectural Grandeur & Stage Atmosphere',
    subtitle: 'Cathedral arches, crystal chandelier illumination, and venue logistics.',
    detail: 'Calculate grand ballroom rentals, stage & mandap rigging, generator fuel, and acoustic sound overheads before the first guest enters.',
    metricLabel: 'Venue & Decor Allocation',
    metricValue: '₹1,50,000 / Day',
  },
  {
    id: 1,
    tag: 'STAGE 02 • THE GOURMET FEAST',
    title: 'Multi-Course Dining & Cloche Precision',
    subtitle: 'From live royal starters to five-course wedding banquets.',
    detail: 'Granular plate calibration separating ingredient cost price from host selling rate. Never let buffet overages erode your margins.',
    metricLabel: 'Base Catering Cost',
    metricValue: '₹1,150 / Plate',
  },
  {
    id: 2,
    tag: 'STAGE 03 • CONFECTIONERY & TOASTS',
    title: 'Tiered Mithai Counters & Champagne Towers',
    subtitle: 'Bulk kilogram confections, live halwai stations, and celebratory toasts.',
    detail: 'Dual-mode sweet engine seamlessly handles per-plate dining desserts alongside 50kg gift boxes and live rabri/jalebi counters.',
    metricLabel: 'Sweets & Beverage Station',
    metricValue: '₹140 / Guest + KG Bulk',
  },
  {
    id: 3,
    tag: 'STAGE 04 • THE ECONOMIC MASTER RING',
    title: 'Unified Per-Plate Margin & P&L Settlement',
    subtitle: 'Dynamic 360° financial breakdown of every single rupee.',
    detail: 'Real-time calculation combining catering, venue, commercial gas cylinders, hospitality staff overtime, and 5% food wastage buffer.',
    metricLabel: 'Net Projected Venue Margin',
    metricValue: '34.8% Profit Margin',
  },
];

interface BanquetMorphGraphicProps {
  currentStage: number;
  onSelectStage?: (stage: number) => void;
  className?: string;
}

export const BanquetMorphGraphic: React.FC<BanquetMorphGraphicProps> = ({
  currentStage,
  onSelectStage,
  className = 'w-full max-w-md aspect-square',
}) => {
  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      {/* Outer ambient glowing halo */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.6, 0.35],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-4 rounded-full bg-gradient-to-tr from-amber-500/20 via-amber-300/10 to-transparent blur-3xl pointer-events-none"
      />

      {/* Rotating Ambient Concentric Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-dashed border-amber-500/20 pointer-events-none"
      />

      {/* Counter-Rotating Fine Hairline Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-6 rounded-full border border-amber-500/10 pointer-events-none"
      />

      {/* Centered Morphing Canvas / SVG Container */}
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {/* STAGE 0: GRAND CHANDELIER & ARCH */}
          {currentStage === 0 && (
            <motion.div
              key="stage-chandelier"
              initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.15, y: 20 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <svg viewBox="0 0 240 240" fill="none" className="w-full h-full drop-shadow-[0_10px_25px_rgba(212,175,55,0.3)]">
                <defs>
                  <linearGradient id="morphGold0" x1="0" y1="0" x2="240" y2="240" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#fef08a" />
                    <stop offset="0.5" stopColor="#d4af37" />
                    <stop offset="1" stopColor="#996515" />
                  </linearGradient>
                </defs>

                {/* Cathedral Arch Framing */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                  d="M40 220 V120 C40 50, 200 50, 200 120 V220"
                  stroke="url(#morphGold0)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />

                {/* Chandelier Stem */}
                <line x1="120" y1="40" x2="120" y2="85" stroke="url(#morphGold0)" strokeWidth="2.5" />
                <circle cx="120" cy="85" r="5" fill="#fef08a" />

                {/* Tier 1 Ring */}
                <ellipse cx="120" cy="115" rx="55" ry="12" stroke="url(#morphGold0)" strokeWidth="2" />
                {/* Tier 2 Ring */}
                <ellipse cx="120" cy="145" rx="35" ry="8" stroke="url(#morphGold0)" strokeWidth="1.5" />
                {/* Tier 3 Ring */}
                <ellipse cx="120" cy="170" rx="18" ry="4" stroke="url(#morphGold0)" strokeWidth="1.2" />

                {/* Hanging Crystals */}
                {[65, 88, 120, 152, 175].map((x, idx) => (
                  <g key={idx}>
                    <line x1={x} y1={115} x2={x} y2={130} stroke="#fef08a" strokeWidth="1" />
                    <polygon points={`${x},130 ${x - 3},138 ${x},146 ${x + 3},138`} fill="url(#morphGold0)" />
                  </g>
                ))}

                {/* Radiant Candle Flames */}
                {[75, 100, 120, 140, 165].map((cx, idx) => (
                  <motion.circle
                    key={`flame-${idx}`}
                    cx={cx}
                    cy={105}
                    r="3"
                    fill="#ffffff"
                    animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.2 }}
                  />
                ))}

                {/* Finial Crystal */}
                <polygon points="120,175 114,190 120,205 126,190" fill="#fef08a" />
              </svg>
            </motion.div>
          )}

          {/* STAGE 1: GOURMET CLOCHE & DINING PLATTER */}
          {currentStage === 1 && (
            <motion.div
              key="stage-cloche"
              initial={{ opacity: 0, scale: 0.85, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.15, rotate: 6 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <svg viewBox="0 0 240 240" fill="none" className="w-full h-full drop-shadow-[0_10px_25px_rgba(212,175,55,0.3)]">
                <defs>
                  <linearGradient id="morphGold1" x1="40" y1="70" x2="200" y2="180" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#fff9db" />
                    <stop offset="0.4" stopColor="#f5d77f" />
                    <stop offset="1" stopColor="#b8860b" />
                  </linearGradient>
                </defs>

                {/* Rising Aroma Vapor Waves */}
                <motion.path
                  d="M108 55 C102 42, 114 32, 108 20"
                  stroke="#fef08a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  animate={{ y: [-4, 4, -4], opacity: [0.4, 0.9, 0.4] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />
                <motion.path
                  d="M120 50 C126 36, 116 26, 124 14"
                  stroke="#fef08a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  animate={{ y: [4, -4, 4], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: 0.3 }}
                />
                <motion.path
                  d="M132 55 C138 42, 128 32, 134 22"
                  stroke="#fef08a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  animate={{ y: [-3, 3, -3], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2.7, repeat: Infinity, delay: 0.6 }}
                />

                {/* Handle Spherical Finial */}
                <circle cx="120" cy="70" r="7" fill="#fef08a" stroke="#b8860b" strokeWidth="1.5" />
                <rect x="117" y="77" width="6" height="6" fill="#d4af37" />

                {/* Cloche Dome */}
                <motion.path
                  d="M48 145 C48 85, 82 76, 120 76 C158 76, 192 85, 192 145 Z"
                  fill="url(#morphGold1)"
                  stroke="#fffdf0"
                  strokeWidth="1.5"
                />

                {/* Polished Dome Reflection Curve */}
                <path
                  d="M68 140 C70 102, 92 86, 120 84"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.45"
                />

                {/* Grand Rim Platter */}
                <ellipse cx="120" cy="150" rx="85" ry="12" fill="url(#morphGold1)" />
                <ellipse cx="120" cy="158" rx="95" ry="8" fill="#11141a" opacity="0.3" />
                <rect x="36" y="148" width="168" height="4" rx="2" fill="#fffdf0" opacity="0.9" />

                {/* Dining Cutlery Accents */}
                <line x1="80" y1="175" x2="105" y2="175" stroke="#f5d77f" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="135" y1="175" x2="160" y2="175" stroke="#f5d77f" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="120" cy="175" r="2.5" fill="#fef08a" />
              </svg>
            </motion.div>
          )}

          {/* STAGE 2: CHAMPAGNE TOWER & MITHAI DESSERT CAROUSEL */}
          {currentStage === 2 && (
            <motion.div
              key="stage-sweets-tower"
              initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.15, y: -20 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <svg viewBox="0 0 240 240" fill="none" className="w-full h-full drop-shadow-[0_10px_25px_rgba(212,175,55,0.3)]">
                <defs>
                  <linearGradient id="morphGold2" x1="30" y1="30" x2="210" y2="210" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#fef08a" />
                    <stop offset="0.5" stopColor="#d4af37" />
                    <stop offset="1" stopColor="#e11d48" />
                  </linearGradient>
                </defs>

                {/* Tier 1 - Top Champagne Coupe */}
                <path d="M105 50 L110 70 L118 70 L118 90 L112 90 L112 92 L128 92 L128 90 L122 90 L122 70 L130 70 L135 50 Z" stroke="url(#morphGold2)" strokeWidth="1.8" fill="rgba(212,175,55,0.15)" />
                {/* Champagne Cascade Stream */}
                <motion.line
                  x1="120"
                  y1="50"
                  x2="120"
                  y2="105"
                  stroke="#fef08a"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  animate={{ strokeDashoffset: [0, -14] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                />

                {/* Tier 2 - Middle Two Coupes */}
                <path d="M85 95 L90 115 L98 115 L98 135 L92 135 L92 137 L108 137 L108 135 L102 135 L102 115 L110 115 L115 95 Z" stroke="url(#morphGold2)" strokeWidth="1.5" fill="rgba(212,175,55,0.12)" />
                <path d="M125 95 L130 115 L138 115 L138 135 L132 135 L132 137 L148 137 L148 135 L142 135 L142 115 L150 115 L155 95 Z" stroke="url(#morphGold2)" strokeWidth="1.5" fill="rgba(212,175,55,0.12)" />

                {/* Tier 3 - Grand Confectionery Tray Platter */}
                <ellipse cx="120" cy="155" rx="75" ry="12" stroke="url(#morphGold2)" strokeWidth="2" fill="rgba(212,175,55,0.08)" />

                {/* Handcrafted Mithai & Confectionery Spheres */}
                {[
                  { cx: 70, cy: 153, r: 6, fill: '#f59e0b' },
                  { cx: 88, cy: 156, r: 7, fill: '#d4af37' },
                  { cx: 108, cy: 157, r: 6.5, fill: '#fbbf24' },
                  { cx: 132, cy: 157, r: 7, fill: '#f59e0b' },
                  { cx: 152, cy: 156, r: 6.5, fill: '#fbbf24' },
                  { cx: 170, cy: 153, r: 6, fill: '#d4af37' },
                ].map((sweet, idx) => (
                  <motion.circle
                    key={`sweet-${idx}`}
                    cx={sweet.cx}
                    cy={sweet.cy}
                    r={sweet.r}
                    fill={sweet.fill}
                    stroke="#ffffff"
                    strokeWidth="0.8"
                    animate={{ y: [-1.5, 1.5, -1.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: idx * 0.15 }}
                  />
                ))}

                {/* Floating Champagne Effervescence */}
                {[
                  { cx: 110, cy: 40 },
                  { cx: 130, cy: 35 },
                  { cx: 95, cy: 80 },
                  { cx: 145, cy: 75 },
                  { cx: 120, cy: 25 },
                ].map((b, idx) => (
                  <motion.circle
                    key={`bubble-${idx}`}
                    cx={b.cx}
                    cy={b.cy}
                    r="1.8"
                    fill="#ffffff"
                    animate={{ y: [-6, 2, -6], opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: idx * 0.25 }}
                  />
                ))}

                {/* Base Stand */}
                <path d="M100 185 H140 L135 195 H105 Z" fill="url(#morphGold2)" />
              </svg>
            </motion.div>
          )}

          {/* STAGE 3: THE ECONOMIC MASTER RING */}
          {currentStage === 3 && (
            <motion.div
              key="stage-master-ring"
              initial={{ opacity: 0, scale: 0.8, rotate: 12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.15, rotate: -6 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <svg viewBox="0 0 240 240" fill="none" className="w-full h-full drop-shadow-[0_10px_30px_rgba(212,175,55,0.4)]">
                {/* Background Ring Track */}
                <circle cx="120" cy="120" r="82" stroke="rgba(212,175,55,0.15)" strokeWidth="16" />

                {/* Catering Arc (Gold) */}
                <circle
                  cx="120"
                  cy="120"
                  r="82"
                  stroke="#d4af37"
                  strokeWidth="16"
                  strokeDasharray="280 515"
                  strokeDashoffset="0"
                  strokeLinecap="round"
                />

                {/* Venue Arc (Amber) */}
                <circle
                  cx="120"
                  cy="120"
                  r="82"
                  stroke="#f59e0b"
                  strokeWidth="16"
                  strokeDasharray="110 515"
                  strokeDashoffset="-290"
                  strokeLinecap="round"
                />

                {/* Sweets Arc (Rose) */}
                <circle
                  cx="120"
                  cy="120"
                  r="82"
                  stroke="#ec4899"
                  strokeWidth="16"
                  strokeDasharray="65 515"
                  strokeDashoffset="-410"
                  strokeLinecap="round"
                />

                {/* Overhead & Gas Arc (Emerald) */}
                <circle
                  cx="120"
                  cy="120"
                  r="82"
                  stroke="#10b981"
                  strokeWidth="16"
                  strokeDasharray="40 515"
                  strokeDashoffset="-480"
                  strokeLinecap="round"
                />

                {/* Pulsing Central Target Badge */}
                <motion.circle
                  cx="120"
                  cy="120"
                  r="45"
                  fill="rgba(26,31,44,0.85)"
                  stroke="#d4af37"
                  strokeWidth="1.5"
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </svg>

              {/* Center Text inside the Master Ring */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
                <span className="text-[10px] uppercase tracking-widest text-amber-500 font-bold font-body">
                  Target Margin
                </span>
                <span className="text-2xl sm:text-3xl font-bold font-display text-foreground">
                  34.8%
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-body font-medium mt-0.5">
                  ₹1,150 / Plate
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Stage Selector Dots / Navigation Pills Below Graphic */}
      <div className="flex items-center gap-2 mt-4 z-10">
        {BANQUET_MORPH_STAGES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onSelectStage?.(s.id)}
            className={`transition-all duration-300 rounded-full ${
              currentStage === s.id
                ? 'w-8 h-2.5 bg-amber-500 shadow-sm shadow-amber-500/50'
                : 'w-2.5 h-2.5 bg-border hover:bg-muted-foreground'
            }`}
            aria-label={`Go to ${s.title}`}
          />
        ))}
      </div>
    </div>
  );
};

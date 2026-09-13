import React from 'react';
import { motion } from 'framer-motion';

/**
 * High-Motion Grand Art-Deco Banquet Chandelier
 * Kinetic pendulum sway with crystal prism refractions, flickering candle embers, and rich metallic gold contrast.
 */
/**
 * High-Motion Grand Art-Deco Banquet Chandelier
 * Kinetic pendulum sway with crystal prism refractions, flickering candle embers, rotating ambient light beams, and rich metallic gold contrast.
 */
export const GrandChandelier: React.FC<{ className?: string }> = ({ className = 'w-52 h-52' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Ambient warm radial backlight */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 bg-amber-400/25 blur-3xl rounded-full pointer-events-none"
      />

      {/* Rotating Radiant Light Rays in Background */}
      <motion.svg
        viewBox="0 0 200 200"
        fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
      >
        {[...Array(12)].map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x2 = 100 + 95 * Math.cos(angle);
          const y2 = 100 + 95 * Math.sin(angle);
          return (
            <line
              key={i}
              x1="100"
              y1="100"
              x2={x2}
              y2={y2}
              stroke="#f59e0b"
              strokeWidth="0.8"
              strokeDasharray="4 6"
            />
          );
        })}
      </motion.svg>

      {/* Grand Chandelier Body with Pendulum Sway */}
      <motion.svg
        viewBox="0 0 200 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ rotate: [-2.8, 2.8, -2.8] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.05, rotate: 0 }}
        style={{ transformOrigin: '100px 10px' }}
        className="w-full h-full drop-shadow-[0_14px_28px_rgba(184,134,11,0.32)] cursor-pointer"
      >
        <defs>
          <linearGradient id="goldStemRich" x1="100" y1="0" x2="100" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#784f08" />
            <stop offset="0.35" stopColor="#d4af37" />
            <stop offset="0.7" stopColor="#fef08a" />
            <stop offset="1" stopColor="#996515" />
          </linearGradient>

          <linearGradient id="goldRingRich" x1="20" y1="90" x2="180" y2="90" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8c6210" />
            <stop offset="0.25" stopColor="#d4af37" />
            <stop offset="0.5" stopColor="#fffbeb" />
            <stop offset="0.75" stopColor="#d4af37" />
            <stop offset="1" stopColor="#684206" />
          </linearGradient>

          <radialGradient id="candleFlameGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#fef08a" />
            <stop offset="60%" stopColor="#f59e0b" />
            <stop offset="90%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ceiling Mount / Rosette */}
        <path d="M80 10 H120 V16 H80 Z" fill="url(#goldStemRich)" stroke="#684206" strokeWidth="1" />
        <line x1="100" y1="16" x2="100" y2="60" stroke="url(#goldStemRich)" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="100" cy="62" r="6.5" fill="#d4af37" stroke="#784f08" strokeWidth="1.2" />

        {/* Top Canopy Ring */}
        <ellipse cx="100" cy="75" rx="34" ry="7.5" stroke="url(#goldRingRich)" strokeWidth="2.2" fill="none" />

        {/* Outer Tier Ring */}
        <ellipse cx="100" cy="110" rx="74" ry="14" stroke="url(#goldRingRich)" strokeWidth="2.6" fill="none" />
        {/* Inner Tier Ring */}
        <ellipse cx="100" cy="138" rx="48" ry="9.5" stroke="url(#goldRingRich)" strokeWidth="2.2" fill="none" />
        {/* Bottom Tier Ring */}
        <ellipse cx="100" cy="162" rx="25" ry="5.5" stroke="url(#goldRingRich)" strokeWidth="1.8" fill="none" />

        {/* Connecting Filigree Chains */}
        <path d="M100 62 Q68 84 26 110" stroke="#b8860b" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.9" />
        <path d="M100 62 Q132 84 174 110" stroke="#b8860b" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.9" />
        <path d="M100 62 Q84 85 52 138" stroke="#b8860b" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.9" />
        <path d="M100 62 Q116 85 148 138" stroke="#b8860b" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.9" />

        {/* Candle Lights & Dancing Flame Embers */}
        {[
          { cx: 34, cy: 104, delay: 0 },
          { cx: 62, cy: 116, delay: 0.35 },
          { cx: 100, cy: 121, delay: 0.7 },
          { cx: 138, cy: 116, delay: 0.2 },
          { cx: 166, cy: 104, delay: 0.55 },
        ].map((candle, idx) => (
          <g key={idx}>
            {/* Candle Base & Wax */}
            <rect x={candle.cx - 2} y={candle.cy - 15} width="4.2" height="15" fill="#fffdfa" stroke="#d4af37" strokeWidth="0.8" rx="1" />
            <ellipse cx={candle.cx} cy={candle.cy - 15} rx="2.1" ry="1" fill="#fef3c7" />

            {/* Candle Flame Glow Halo */}
            <motion.circle
              cx={candle.cx}
              cy={candle.cy - 20}
              r="10"
              fill="rgba(251, 191, 36, 0.22)"
              animate={{ scale: [0.85, 1.3, 0.85], opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 1.8 + idx * 0.2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Flickering Animated Flame */}
            <motion.g
              animate={{
                scale: [1, 1.3, 0.9, 1.2, 1],
                y: [0, -2, 0.5, -1.2, 0],
                opacity: [0.9, 1, 0.8, 1, 0.9],
              }}
              transition={{
                duration: 1.4 + (idx % 3) * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: candle.delay,
              }}
              style={{ transformOrigin: `${candle.cx}px ${candle.cy - 15}px` }}
            >
              <path
                d={`M${candle.cx} ${candle.cy - 26} C${candle.cx - 4} ${candle.cy - 20}, ${candle.cx - 3} ${candle.cy - 15}, ${candle.cx} ${candle.cy - 14} C${candle.cx + 3} ${candle.cy - 15}, ${candle.cx + 4} ${candle.cy - 20}, ${candle.cx} ${candle.cy - 26} Z`}
                fill="url(#candleFlameGlow)"
              />
              <circle cx={candle.cx} cy={candle.cy - 19} r="1.6" fill="#ffffff" />
            </motion.g>
          </g>
        ))}

        {/* Hanging Crystal Prisms with Dynamic Shimmering Glints */}
        {[26, 46, 70, 100, 130, 154, 174].map((x, i) => {
          const y = 110 + (i === 3 ? 4 : i === 2 || i === 4 ? 2 : 0);
          return (
            <g key={`t1-${i}`}>
              <line x1={x} y1={y} x2={x} y2={y + 13} stroke="#b8860b" strokeWidth="1" />
              <polygon
                points={`${x},${y + 13} ${x - 4},${y + 22} ${x},${y + 30} ${x + 4},${y + 22}`}
                fill="url(#goldRingRich)"
                stroke="#684206"
                strokeWidth="0.6"
              />
              {/* 4-Pointed Star Shimmer Glint */}
              <motion.g
                animate={{
                  opacity: [0.1, 1, 0.1],
                  scale: [0.6, 1.4, 0.6],
                  rotate: [0, 90, 180],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: (i * 0.32) % 2,
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: `${x}px ${y + 22}px` }}
              >
                <circle cx={x} cy={y + 22} r="1.5" fill="#ffffff" />
                <line x1={x - 3} y1={y + 22} x2={x + 3} y2={y + 22} stroke="#ffffff" strokeWidth="0.8" />
                <line x1={x} y1={y + 19} x2={x} y2={y + 25} stroke="#ffffff" strokeWidth="0.8" />
              </motion.g>
            </g>
          );
        })}

        {/* Tier 2 Droplets */}
        {[52, 74, 100, 126, 148].map((x, i) => {
          const y = 138 + (i === 2 ? 3 : 0);
          return (
            <g key={`t2-${i}`}>
              <line x1={x} y1={y} x2={x} y2={y + 11} stroke="#b8860b" strokeWidth="1" />
              <polygon
                points={`${x},${y + 11} ${x - 3.2},${y + 18} ${x},${y + 26} ${x + 3.2},${y + 18}`}
                fill="url(#goldRingRich)"
                stroke="#684206"
                strokeWidth="0.6"
              />
            </g>
          );
        })}

        {/* Tier 3 Finial Crystal */}
        <g>
          <line x1="100" y1="162" x2="100" y2="182" stroke="#b8860b" strokeWidth="1.3" />
          <polygon
            points="100,182 92,198 100,214 108,198"
            fill="url(#goldRingRich)"
            stroke="#684206"
            strokeWidth="0.8"
          />
          <motion.circle
            cx="100"
            cy="198"
            r="2"
            fill="#ffffff"
            animate={{ scale: [1, 1.8, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </g>
      </motion.svg>
    </div>
  );
};

/**
 * High-Motion Gourmet Dining Banquet Cloche
 * Continuous gentle floating, sinuous animated steam spirals, polished dome sheen sweep, and interactive lift reveal.
 */
/**
 * High-Motion Gourmet Dining Banquet Cloche
 * Continuous gentle floating, sinuous animated steam spirals, polished dome sheen sweep, and interactive lift reveal.
 */
export const GourmetCloche: React.FC<{ className?: string; isAutoLifting?: boolean }> = ({
  className = 'w-44 h-44',
  isAutoLifting = false,
}) => {
  return (
    <div className={`relative flex items-center justify-center group cursor-pointer select-none ${className}`}>
      {/* Warm culinary glow */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3.5, repeat: Infinity }}
        className="absolute inset-0 bg-amber-400/20 blur-2xl rounded-full pointer-events-none"
      />

      <svg
        viewBox="0 0 160 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_14px_28px_rgba(184,134,11,0.28)]"
      >
        <defs>
          <linearGradient id="clocheGoldRich" x1="30" y1="40" x2="130" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fffbeb" />
            <stop offset="0.25" stopColor="#fef08a" />
            <stop offset="0.5" stopColor="#d4af37" />
            <stop offset="0.8" stopColor="#e6a817" />
            <stop offset="1" stopColor="#784f08" />
          </linearGradient>

          <linearGradient id="platterRimRich" x1="10" y1="105" x2="150" y2="105" gradientUnits="userSpaceOnUse">
            <stop stopColor="#784f08" />
            <stop offset="0.25" stopColor="#d4af37" />
            <stop offset="0.5" stopColor="#fffbeb" />
            <stop offset="0.75" stopColor="#d4af37" />
            <stop offset="1" stopColor="#784f08" />
          </linearGradient>

          <linearGradient id="steamGradient" x1="0" y1="1" x2="0" y2="0">
            <stop stopColor="#d4af37" stopOpacity="0.85" />
            <stop offset="0.4" stopColor="#f59e0b" stopOpacity="0.6" />
            <stop offset="1" stopColor="#fbbf24" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="biryaniGold" x1="45" y1="85" x2="115" y2="98" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f59e0b" />
            <stop offset="0.5" stopColor="#d97706" />
            <stop offset="1" stopColor="#b45309" />
          </linearGradient>
        </defs>

        {/* Continuous Sinuous Gourmet Steam Waves */}
        {[
          { d: 'M68 34 C60 22, 74 12, 68 2', delay: 0, dur: 2.2 },
          { d: 'M80 32 C88 18, 74 8, 84 0', delay: 0.35, dur: 2.0 },
          { d: 'M92 35 C98 22, 86 14, 94 4', delay: 0.7, dur: 2.5 },
          { d: 'M75 28 C70 18, 82 10, 78 2', delay: 1.1, dur: 2.3 },
        ].map((steam, i) => (
          <motion.path
            key={i}
            d={steam.d}
            stroke="url(#steamGradient)"
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={{
              y: [-2, -10, -2],
              opacity: [0.2, 0.95, 0.2],
            }}
            transition={{
              duration: steam.dur,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: steam.delay,
            }}
          />
        ))}

        {/* Revealed Delicacies on Platter (Biryani & Royal Kebabs) */}
        <g id="feast-delicacies">
          {/* Savory mound base */}
          <path d="M42 96 Q80 80 118 96 Z" fill="url(#biryaniGold)" opacity="0.95" />
          {/* Charcoal Kebabs & Garnishes */}
          <ellipse cx="60" cy="91" rx="5" ry="3.5" fill="#78350f" />
          <ellipse cx="76" cy="88" rx="6" ry="4" fill="#92400e" />
          <ellipse cx="94" cy="87" rx="5.5" ry="3.8" fill="#b45309" />
          <ellipse cx="106" cy="91" rx="4.5" ry="3" fill="#78350f" />
          {/* Fresh Mint & Micro-Herb Leaves */}
          <circle cx="70" cy="85" r="1.8" fill="#10b981" />
          <circle cx="83" cy="84" r="1.6" fill="#059669" />
          <circle cx="98" cy="85" r="1.8" fill="#10b981" />
          {/* Edible Silver/Gold Leaf Foil Accent */}
          <polygon points="76,86 78,84 80,86 78,88" fill="#ffffff" opacity="0.9" />
          <polygon points="88,85 90,83 92,85 90,87" fill="#ffffff" opacity="0.9" />
        </g>

        {/* Cloche Dome - Animated with Continuous Float & High-Motion Hover Lift */}
        <motion.g
          animate={
            isAutoLifting
              ? { y: [0, -22, -22, 0] }
              : { y: [0, -3, 0] }
          }
          whileHover={{
            y: -24,
            transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
          }}
          transition={
            isAutoLifting
              ? { duration: 4.5, repeat: Infinity, times: [0, 0.35, 0.75, 1], ease: 'easeInOut' }
              : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          {/* Handle Ring / Spherical Finial */}
          <circle cx="80" cy="42" r="5.5" fill="#d4af37" stroke="#784f08" strokeWidth="1.2" />
          <rect x="77.5" y="47" width="5" height="4" fill="#996515" />

          {/* Cloche Dome Main Body */}
          <path
            d="M26 96 C26 52, 50 45, 80 45 C110 45, 134 52, 134 96 Z"
            fill="url(#clocheGoldRich)"
            stroke="#784f08"
            strokeWidth="1.5"
          />

          {/* Specular Light Curved Sheen */}
          <path
            d="M38 92 C40 64, 58 52, 80 50"
            stroke="#ffffff"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path
            d="M86 50 C108 52, 122 64, 124 92"
            stroke="#784f08"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Cloche Lower Lip Ring */}
          <rect x="23" y="94" width="114" height="4.5" rx="2" fill="url(#platterRimRich)" stroke="#784f08" strokeWidth="1" />
        </motion.g>

        {/* Platter Base */}
        <ellipse cx="80" cy="100" rx="60" ry="8" fill="url(#platterRimRich)" stroke="#784f08" strokeWidth="1.2" />
        <ellipse cx="80" cy="105" rx="66" ry="6" fill="#181c24" opacity="0.1" />
        <rect x="22" y="98" width="116" height="3" rx="1.5" fill="#fef08a" />
      </svg>
    </div>
  );
};

/**
 * High-Motion Champagne Toast & Cascading Flutes
 * Crisp celebratory toast with kinetic clink animation, starburst flashes, and streaming effervescent golden bubbles.
 */
export const ChampagneFlutes: React.FC<{ className?: string }> = ({ className = 'w-44 h-44' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Ambient warm champagne glow */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute inset-0 bg-amber-400/20 blur-2xl rounded-full pointer-events-none"
      />

      <svg
        viewBox="0 0 160 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_14px_28px_rgba(184,134,11,0.25)]"
      >
        <defs>
          <linearGradient id="champagneGoldRich" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#fffbeb" />
            <stop offset="0.3" stopColor="#fef08a" />
            <stop offset="0.7" stopColor="#d4af37" />
            <stop offset="1" stopColor="#784f08" />
          </linearGradient>

          <linearGradient id="liquidGold" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#fef08a" />
            <stop offset="0.5" stopColor="#f59e0b" />
            <stop offset="1" stopColor="#b45309" />
          </linearGradient>
        </defs>

        {/* Left Flute with Clink Motion */}
        <motion.g
          animate={{
            rotate: [13, 2, 13],
            x: [0, 6, 0],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{ rotate: 3, x: 5 }}
          style={{ transformOrigin: '56px 125px' }}
        >
          {/* Glass Rim & Crystal Stem */}
          <path
            d="M48 26 L50 72 Q54 90 62 92 L62 124 L52 124 L52 127 L72 127 L72 124 L62 124 L62 92 Q70 90 74 72 L76 26 Z"
            stroke="url(#champagneGoldRich)"
            strokeWidth="1.8"
            fill="rgba(255, 248, 220, 0.3)"
          />
          {/* Champagne Liquid Level */}
          <path
            d="M50 48 Q62 53 74 48 L73 72 Q70 86 62 88 Q54 86 51 72 Z"
            fill="url(#liquidGold)"
            opacity="0.88"
          />
          {/* Surface Foam / Froth Line */}
          <ellipse cx="62" cy="48" rx="11" ry="2.5" fill="#ffffff" opacity="0.65" />
          {/* Crystal Sheen Highlight */}
          <path d="M52 32 L53 68 Q55 78 59 82" stroke="#ffffff" strokeWidth="1.4" opacity="0.7" strokeLinecap="round" />
        </motion.g>

        {/* Right Flute with Clink Motion */}
        <motion.g
          animate={{
            rotate: [-13, -2, -13],
            x: [0, -6, 0],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{ rotate: -3, x: -5 }}
          style={{ transformOrigin: '104px 125px' }}
        >
          {/* Glass Rim & Crystal Stem */}
          <path
            d="M84 26 L86 72 Q90 90 98 92 L98 124 L88 124 L88 127 L108 127 L108 124 L98 124 L98 92 Q106 90 110 72 L112 26 Z"
            stroke="url(#champagneGoldRich)"
            strokeWidth="1.8"
            fill="rgba(255, 248, 220, 0.3)"
          />
          {/* Champagne Liquid Level */}
          <path
            d="M86 48 Q98 53 110 48 L109 72 Q106 86 98 88 Q90 86 87 72 Z"
            fill="url(#liquidGold)"
            opacity="0.88"
          />
          {/* Surface Foam / Froth Line */}
          <ellipse cx="98" cy="48" rx="11" ry="2.5" fill="#ffffff" opacity="0.65" />
          {/* Crystal Sheen Highlight */}
          <path d="M108 32 L107 68 Q105 78 101 82" stroke="#ffffff" strokeWidth="1.4" opacity="0.7" strokeLinecap="round" />
        </motion.g>

        {/* Toast Clink Contact Starburst Sparkle & Expanding Ring */}
        <motion.g
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
            rotate: [0, 45, 90],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            times: [0.36, 0.48, 0.6],
            ease: 'easeOut',
          }}
          style={{ transformOrigin: '80px 41px' }}
        >
          <path d="M80 30 L82 38 L90 41 L82 44 L80 52 L78 44 L70 41 L78 38 Z" fill="#ffffff" stroke="#f59e0b" strokeWidth="0.6" />
          <circle cx="80" cy="41" r="3.2" fill="#fef08a" />
          <circle cx="80" cy="41" r="8" stroke="#fbbf24" strokeWidth="0.8" opacity="0.8" fill="none" />
        </motion.g>

        {/* Continuous Effervescent Golden Bubbles Streaming Up (10 streams) */}
        {[
          { cx: 56, dur: 1.6, delay: 0 },
          { cx: 62, dur: 2.0, delay: 0.3 },
          { cx: 66, dur: 1.7, delay: 0.6 },
          { cx: 70, dur: 2.2, delay: 0.9 },
          { cx: 90, dur: 1.8, delay: 0.1 },
          { cx: 95, dur: 2.1, delay: 0.4 },
          { cx: 100, dur: 1.6, delay: 0.7 },
          { cx: 104, dur: 2.3, delay: 1.0 },
        ].map((b, i) => (
          <motion.circle
            key={i}
            cx={b.cx}
            cy={75}
            r={1.3}
            fill="#ffffff"
            stroke="#f59e0b"
            strokeWidth="0.4"
            animate={{
              y: [-4, -46],
              opacity: [0.8, 1, 0],
              scale: [0.8, 1.4, 0.4],
            }}
            transition={{
              duration: b.dur,
              repeat: Infinity,
              ease: 'easeOut',
              delay: b.delay,
            }}
          />
        ))}
      </svg>
    </div>
  );
};

/**
 * Minimalist Architectural Banquet Arch / Grand Stage Mandap
 */
export const BanquetArch: React.FC<{ className?: string }> = ({ className = 'w-full h-40' }) => {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 400 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="archStroke" x1="0" y1="0" x2="400" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="rgba(212,175,55,0.05)" />
            <stop offset="0.3" stopColor="rgba(212,175,55,0.5)" />
            <stop offset="0.5" stopColor="rgba(246,226,122,0.8)" />
            <stop offset="0.7" stopColor="rgba(212,175,55,0.5)" />
            <stop offset="1" stopColor="rgba(212,175,55,0.05)" />
          </linearGradient>
        </defs>

        {/* Outermost Grand Arch */}
        <path
          d="M60 160 V80 C60 20, 340 20, 340 80 V160"
          stroke="url(#archStroke)"
          strokeWidth="1.5"
          strokeDasharray="4 2"
        />

        {/* Intermediate Floral Arch */}
        <path
          d="M90 160 V86 C90 38, 310 38, 310 86 V160"
          stroke="url(#archStroke)"
          strokeWidth="2"
        />

        {/* Inner Arch */}
        <path
          d="M120 160 V94 C120 54, 280 54, 280 94 V160"
          stroke="url(#archStroke)"
          strokeWidth="1"
          opacity="0.7"
        />

        {/* Keystone / Royal Finial */}
        <circle cx="200" cy="38" r="4" fill="#f5d77f" />
        <circle cx="200" cy="22" r="2.5" fill="#f5d77f" opacity="0.6" />

        {/* Hanging Floral Garlands */}
        <path d="M120 94 Q160 110 200 96 Q240 110 280 94" stroke="#d4af37" strokeWidth="1" strokeDasharray="2 3" opacity="0.5" />
      </svg>
    </div>
  );
};

/**
 * Minimalist Tiered Mithai & Dessert Platter
 */
export const MithaiPlatterIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="goldPlate" x1="20" y1="50" x2="80" y2="50" gradientUnits="userSpaceOnUse">
            <stop stopColor="#b8860b" />
            <stop offset="0.5" stopColor="#f5d77f" />
            <stop offset="1" stopColor="#d4af37" />
          </linearGradient>
        </defs>
        {/* Tier Stem */}
        <line x1="50" y1="18" x2="50" y2="85" stroke="url(#goldPlate)" strokeWidth="2.5" />
        <circle cx="50" cy="16" r="4" fill="#f5d77f" />

        {/* Bottom Tier Tray */}
        <ellipse cx="50" cy="74" rx="38" ry="7" stroke="url(#goldPlate)" strokeWidth="1.5" fill="rgba(212,175,55,0.1)" />
        {/* Sweets on Bottom Tier */}
        <circle cx="34" cy="72" r="4" fill="#d4af37" opacity="0.9" />
        <circle cx="45" cy="73" r="3.8" fill="#f5d77f" opacity="0.9" />
        <circle cx="55" cy="73" r="4" fill="#d4af37" opacity="0.9" />
        <circle cx="66" cy="72" r="3.8" fill="#f5d77f" opacity="0.9" />

        {/* Middle Tier Tray */}
        <ellipse cx="50" cy="50" rx="26" ry="5.5" stroke="url(#goldPlate)" strokeWidth="1.5" fill="rgba(212,175,55,0.1)" />
        {/* Sweets on Middle Tier */}
        <circle cx="38" cy="48.5" r="3.2" fill="#f5d77f" />
        <circle cx="50" cy="49" r="3.5" fill="#d4af37" />
        <circle cx="62" cy="48.5" r="3.2" fill="#f5d77f" />

        {/* Top Tier Tray */}
        <ellipse cx="50" cy="30" rx="16" ry="4" stroke="url(#goldPlate)" strokeWidth="1.5" fill="rgba(212,175,55,0.1)" />
        <circle cx="50" cy="28.5" r="2.8" fill="#f5d77f" />

        {/* Base Pedestal */}
        <path d="M42 85 H58 L54 90 H46 Z" fill="url(#goldPlate)" />
      </svg>
    </div>
  );
};

/**
 * Minimalist Service Bell & Hospitality Staffing Illustration
 */
export const HospitalityBellIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <circle cx="50" cy="30" r="3" fill="#f5d77f" />
        <rect x="49" y="33" width="2" height="6" fill="#b8860b" />
        <path
          d="M26 64 C26 44, 40 38, 50 38 C60 38, 74 44, 74 64 Z"
          fill="rgba(212,175,55,0.15)"
          stroke="#d4af37"
          strokeWidth="1.8"
        />
        <rect x="22" y="64" width="56" height="5" rx="2.5" fill="#f5d77f" />
        <line x1="20" y1="72" x2="80" y2="72" stroke="#b8860b" strokeWidth="1.5" strokeLinecap="round" />
        {/* Ring waves */}
        <path d="M18 42 C12 48, 12 56, 18 60" stroke="#f5d77f" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        <path d="M82 42 C88 48, 88 56, 82 60" stroke="#f5d77f" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      </svg>
    </div>
  );
};

/**
 * Animated SVG Radial Plate Cost Breakdown Ring
 * Shows catering, venue, sweets, and overheads dynamically.
 */
export interface BreakdownSegment {
  name: string;
  percentage: number;
  color: string;
  amount: number;
}

export const PlateBreakdownRing: React.FC<{
  segments: BreakdownSegment[];
  totalCost: number;
  perPlateCost: number;
  className?: string;
}> = ({ segments, totalCost, perPlateCost, className = 'w-64 h-64' }) => {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  let accumulatedPercent = 0;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Background Rotating Halo */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-2 rounded-full border border-dashed border-amber-400/20 pointer-events-none"
      />

      <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90 drop-shadow-[0_12px_24px_rgba(184,134,11,0.22)]">
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="transparent"
          stroke="rgba(212,175,55,0.12)"
          strokeWidth="15"
        />
        {segments.map((seg, i) => {
          const strokeDasharray = `${(seg.percentage / 100) * circumference} ${circumference}`;
          const strokeDashoffset = -((accumulatedPercent / 100) * circumference);
          accumulatedPercent += seg.percentage;

          return (
            <circle
              key={i}
              cx="100"
              cy="100"
              r={radius}
              fill="transparent"
              stroke={seg.color}
              strokeWidth="15"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-700 hover:opacity-90"
            />
          );
        })}

        {/* Center Medallion Plate */}
        <circle
          cx="100"
          cy="100"
          r="54"
          fill="#ffffff"
          stroke="#d4af37"
          strokeWidth="2"
          className="drop-shadow-sm"
        />
        <circle
          cx="100"
          cy="100"
          r="50"
          fill="none"
          stroke="rgba(212,175,55,0.25)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>

      {/* Center Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
        <span className="text-[10px] uppercase tracking-widest text-amber-800 font-extrabold font-body">
          Est. Plate Cost
        </span>
        <motion.span
          key={perPlateCost}
          initial={{ scale: 0.9, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 tracking-tight"
        >
          ₹{perPlateCost.toLocaleString('en-IN')}
        </motion.span>
        <span className="text-[10px] text-slate-600 font-body font-semibold mt-0.5">
          ₹{totalCost.toLocaleString('en-IN')} total
        </span>
      </div>
    </div>
  );
};

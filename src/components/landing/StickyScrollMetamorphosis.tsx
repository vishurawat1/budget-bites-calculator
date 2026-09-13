import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Award, ChevronRight, Layers, Play, Pause } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GrandChandelier, GourmetCloche, ChampagneFlutes } from './BanquetGraphics';

interface StageData {
  index: number;
  tag: string;
  badge: string;
  title: string;
  subtitle: string;
  // Left Symmetrical Column
  leftHeader: string;
  specs: { label: string; value: string }[];
  operationalHighlights: string[];
  // Right Symmetrical Column
  rightHeader: string;
  financialMetrics: { label: string; value: string; highlight?: boolean }[];
  profitMargin: string;
  marginColor: string;
}

const METAMORPHOSIS_STAGES: StageData[] = [
  {
    index: 0,
    tag: 'PHASE 01 • THE BALLROOM',
    badge: 'Venue Architecture',
    title: 'Architectural Grandeur & Stage Ambiance',
    subtitle: 'Cathedral arches, crystal chandeliers & ambient lighting',
    leftHeader: 'Venue & Stage Scope',
    specs: [
      { label: 'Ballroom Capacity', value: '1,500 Guests' },
      { label: 'Stage Dimensions', value: '45ft x 24ft Mandap' },
      { label: 'Lighting Rig', value: '48 Intelligent DMX Heads' },
      { label: 'Backbone Power', value: '125 kVA Soundproof GenSet' },
    ],
    operationalHighlights: [
      'Comprehensive hall rental schedule & cleaning overhead',
      'Mandap structural setup, stage drapes & floral anchors',
      'High-output generator diesel & HVAC electrical buffers',
    ],
    rightHeader: 'Venue Financial Allocation',
    financialMetrics: [
      { label: 'Hall Rental Baseline', value: '₹1,25,000 / Day' },
      { label: 'Stage Rigging & Decor', value: '₹45,000' },
      { label: 'Generator & Fuel Overhead', value: '₹15,000' },
    ],
    profitMargin: 'Included in Base Contract',
    marginColor: 'text-amber-500',
  },
  {
    index: 1,
    tag: 'PHASE 02 • THE GOURMET FEAST',
    badge: 'Multi-Course Catering',
    title: 'Multi-Course Dining & Cloche Precision',
    subtitle: 'From live royal starters to five-course royal spreads',
    leftHeader: 'Feast Course Execution',
    specs: [
      { label: 'Dining Courses', value: '5-Course Royal Spread' },
      { label: 'Live Starter Counters', value: '6 Gourmet Pods' },
      { label: 'Menu Split', value: '70% Veg / 30% Non-Veg' },
      { label: 'Buffet Rotation', value: 'Continuous 4-Hour Service' },
    ],
    operationalHighlights: [
      'Granular ingredient cost price vs host selling rate tracking',
      'Real-time automated portion sizing per confirmed attendee',
      'Live chaat, charcoal kebabs & artisanal bread tandoors',
    ],
    rightHeader: 'Per-Plate Economic Breakdown',
    financialMetrics: [
      { label: 'Kitchen Ingredient Cost', value: '₹480 / Plate' },
      { label: 'Menu Selling Rate', value: '₹1,150 / Plate', highlight: true },
      { label: 'Food Gross Profit', value: '₹670 / Plate' },
    ],
    profitMargin: '58.2% Gross Food Margin',
    marginColor: 'text-emerald-400',
  },
  {
    index: 2,
    tag: 'PHASE 03 • CONFECTIONERY & TOASTS',
    badge: 'Desserts & Beverages',
    title: 'Tiered Mithai Counters & Champagne Towers',
    subtitle: 'Bulk kilogram confections & cascading celebratory flutes',
    leftHeader: 'Confectionery Logistics',
    specs: [
      { label: 'Dessert Courses', value: '4 Artisanal Sweets' },
      { label: 'Bulk Gifting Boxes', value: '50 Kilograms (Kaju Katli)' },
      { label: 'Live Halwai Station', value: 'Hot Saffron Jalebi & Rabri' },
      { label: 'Toasting Coupes', value: '3-Tier Champagne Tower' },
    ],
    operationalHighlights: [
      'Dual-mode engine: per-guest servings + bulk KG gifting boxes',
      'Live confectionery counters (Tawa Mithai & Ice Cream)',
      'Celebratory mocktail & cocktail glassware logistics',
    ],
    rightHeader: 'Confectionery Financials',
    financialMetrics: [
      { label: 'Per-Plate Desserts', value: '₹140 / Guest' },
      { label: 'Bulk KG Confections', value: '₹850 / Kg (50kg)' },
      { label: 'Beverage Glassware Fee', value: '₹22,500' },
    ],
    profitMargin: '48.5% Sweet Margin',
    marginColor: 'text-rose-400',
  },
  {
    index: 3,
    tag: 'PHASE 04 • THE MASTER RING',
    badge: 'Financial P&L Settlement',
    title: 'Unified Per-Plate Margin & P&L Settlement',
    subtitle: 'Dynamic 360° economic breakdown of every single rupee',
    leftHeader: 'Overhead & Kitchen Utilities',
    specs: [
      { label: 'Kitchen Staff Wages', value: '₹35,000 (12 Crew)' },
      { label: 'Commercial LPG Cylinders', value: '14 Commercial Units' },
      { label: 'Intelligent Food Wastage', value: '5% Buffer (₹42,500)' },
      { label: 'Effective Plate Rate', value: '₹1,150 / Plate Avg' },
    ],
    operationalHighlights: [
      'Eliminates margin leakage from forgotten utility expenses',
      'Automated 5% wastage cushion prevents kitchen shortfalls',
      'Client-ready, crystal-clear quotation ready in under 5 minutes',
    ],
    rightHeader: 'Net Event P&L Summary',
    financialMetrics: [
      { label: 'Total Event Revenue', value: '₹14,50,000', highlight: true },
      { label: 'Total Kitchen & Venue Cost', value: '₹9,45,000' },
      { label: 'Net Operating Profit', value: '₹5,05,000' },
    ],
    profitMargin: '34.8% Net Venue Margin',
    marginColor: 'text-emerald-400',
  },
];

export const StickyScrollMetamorphosis: React.FC = () => {
  const navigate = useNavigate();
  const [activeStage, setActiveStage] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  // Automatic high-motion transformation cycle every 4.5 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % METAMORPHOSIS_STAGES.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const current = METAMORPHOSIS_STAGES[activeStage] || METAMORPHOSIS_STAGES[0];

  return (
    <section className="relative z-10 py-20 border-y border-amber-500/20 bg-gradient-to-b from-card/30 via-background to-card/30 overflow-hidden">
      <div className="container max-w-7xl mx-auto space-y-12">
        {/* Symmetrical Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold font-body tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Living Banquet Metamorphosis</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground tracking-tight">
            Watch Every Element Reshape Into Financial Precision
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground font-body max-w-2xl mx-auto">
            From chandelier-lit ballrooms to five-course gourmet cloches and master financial margins, explore the complete transformation of a banquet celebration.
          </p>

          {/* Auto-Play Toggle & Status */}
          <div className="pt-2 flex items-center justify-center gap-3 text-xs font-body text-muted-foreground">
            <button
              type="button"
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-amber-300/80 text-slate-800 hover:text-amber-900 hover:border-amber-400 transition-colors shadow-sm font-medium"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-amber-600" />
                  <span>Pause Auto-Morph</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-amber-600" />
                  <span>Resume Auto-Morph</span>
                </>
              )}
            </button>
            <span className="text-[11px] text-amber-800 font-bold">
              Transforming every 4.5s • Phase 0{activeStage + 1} of 04
            </span>
          </div>
        </div>

        {/* PERFECT SYMMETRY: 3-COLUMN BALANCED COMPOSITION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT COLUMN: Experience & Operational Scope (Symmetrical Left Pillar) */}
          <motion.div
            key={`left-${current.index}`}
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 p-6 sm:p-8 rounded-3xl glass-card border border-amber-300/60 flex flex-col justify-between shadow-xl backdrop-blur-xl bg-white/90"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-amber-200/80">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 font-body">
                  Operational Logistics
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                  {current.badge}
                </span>
              </div>

              <div>
                <h4 className="font-display text-2xl font-bold text-slate-900">
                  {current.leftHeader}
                </h4>
                <p className="text-xs text-muted-foreground font-body mt-1">
                  Key parameters calibrated in the calculator
                </p>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {current.specs.map((spec, i) => (
                  <div key={i} className="p-3 rounded-xl bg-amber-50/50 border border-amber-200/80">
                    <span className="text-[10px] uppercase text-muted-foreground font-body block truncate">
                      {spec.label}
                    </span>
                    <span className="font-display font-bold text-sm sm:text-base text-slate-900 block truncate mt-0.5">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Highlights Bullet List */}
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider block">
                  System Safeguards:
                </span>
                {current.operationalHighlights.map((hl, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-700 font-body">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-amber-200/60 text-[11px] text-muted-foreground font-body">
              All specs update dynamically with guest count & tier adjustments.
            </div>
          </motion.div>

          {/* CENTER COLUMN: The Morphing Reshaping Visual Core (Symmetrical Centerpiece) */}
          <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl glass-card border border-amber-400/50 flex flex-col items-center justify-between shadow-2xl relative overflow-hidden bg-gradient-to-b from-amber-100/40 via-white/95 to-amber-50/60">
            {/* Ambient Warm Radial Aura */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-radial from-amber-400/20 via-transparent to-transparent rounded-full blur-3xl pointer-events-none"
            />

            {/* Top Stage Indicator Pill */}
            <div className="z-10 text-center space-y-1">
              <span className="text-[10px] uppercase tracking-widest font-extrabold text-amber-800 font-body block">
                {current.tag}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                {current.title}
              </h3>
            </div>

            {/* The SVG Morphing Display */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 my-4 flex items-center justify-center z-10">
              {/* Continuous Rotating Halo Astrolabe Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-dashed border-amber-500/40 pointer-events-none"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-amber-500/30 pointer-events-none"
              />

              <AnimatePresence>
                {/* STAGE 0: BALLROOM ARCH & CHANDELIER */}
                {activeStage === 0 && (
                  <motion.div
                    key="stage-0"
                    initial={{ opacity: 0, scale: 0.75, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 1.25, rotate: 10 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <GrandChandelier className="w-56 h-56" />
                  </motion.div>
                )}

                {/* STAGE 1: GOURMET CLOCHE PLATTER */}
                {activeStage === 1 && (
                  <motion.div
                    key="stage-1"
                    initial={{ opacity: 0, scale: 0.75, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.25, rotate: -10 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <GourmetCloche className="w-56 h-56" isAutoLifting={true} />
                  </motion.div>
                )}

                {/* STAGE 2: CHAMPAGNE TOWER & MITHAI PLATTER */}
                {activeStage === 2 && (
                  <motion.div
                    key="stage-2"
                    initial={{ opacity: 0, scale: 0.75, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 1.25, y: -20 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <ChampagneFlutes className="w-56 h-56" />
                  </motion.div>
                )}

                {/* STAGE 3: 3D MASTER ECONOMIC PLATE RING */}
                {activeStage === 3 && (
                  <motion.div
                    key="stage-3"
                    initial={{ opacity: 0, scale: 0.75, rotate: 20 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 1.25, rotate: -20 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    {/* Orbiting Golden Energy Bead */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-2 pointer-events-none"
                    >
                      <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_12px_#f59e0b] -top-1.5 left-1/2 -translate-x-1/2 absolute" />
                    </motion.div>

                    <svg viewBox="0 0 240 240" fill="none" className="w-full h-full drop-shadow-[0_15px_40px_rgba(184,134,11,0.35)]">
                      <circle cx="120" cy="120" r="85" stroke="rgba(212,175,55,0.2)" strokeWidth="18" />
                      <circle
                        cx="120"
                        cy="120"
                        r="85"
                        stroke="#b8860b"
                        strokeWidth="18"
                        strokeDasharray="290 534"
                        strokeDashoffset="0"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="120"
                        cy="120"
                        r="85"
                        stroke="#d97706"
                        strokeWidth="18"
                        strokeDasharray="115 534"
                        strokeDashoffset="-300"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="120"
                        cy="120"
                        r="85"
                        stroke="#e11d48"
                        strokeWidth="18"
                        strokeDasharray="65 534"
                        strokeDashoffset="-425"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="120"
                        cy="120"
                        r="85"
                        stroke="#0d9488"
                        strokeWidth="18"
                        strokeDasharray="40 534"
                        strokeDashoffset="-495"
                        strokeLinecap="round"
                      />
                      {/* Center Luminous White/Gold Core */}
                      <motion.circle
                        cx="120"
                        cy="120"
                        r="48"
                        fill="#ffffff"
                        stroke="#d4af37"
                        strokeWidth="2.5"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                        className="drop-shadow-md"
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
                      <span className="text-[10px] uppercase tracking-widest text-amber-800 font-extrabold font-body">
                        Target Margin
                      </span>
                      <motion.span
                        key={`margin-${activeStage}`}
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.4 }}
                        className="text-3xl font-bold font-display text-slate-900"
                      >
                        34.8%
                      </motion.span>
                      <span className="text-[11px] text-emerald-700 font-body font-bold mt-0.5">
                        ₹1,150 / Plate
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Morph Pill */}
            <div className="z-10 text-center">
              <span className="text-xs font-bold text-amber-800 font-body block">
                {current.subtitle}
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: Financial Architecture & Margins (Symmetrical Right Pillar) */}
          <motion.div
            key={`right-${current.index}`}
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 p-6 sm:p-8 rounded-3xl glass-card border border-amber-300/60 flex flex-col justify-between shadow-xl backdrop-blur-xl bg-white/90"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-amber-200/80">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 font-body">
                  Financial Analytics
                </span>
                <span className="text-xs font-bold font-body text-emerald-700">
                  Real-Time Audit
                </span>
              </div>

              <div>
                <h4 className="font-display text-2xl font-bold text-slate-900">
                  {current.rightHeader}
                </h4>
                <p className="text-xs text-muted-foreground font-body mt-1">
                  Itemized margins calibrated per event
                </p>
              </div>

              {/* Financial Metrics Cards */}
              <div className="space-y-2.5 pt-2">
                {current.financialMetrics.map((fm, i) => (
                  <div
                    key={i}
                    className={`p-3.5 rounded-xl border flex items-center justify-between ${
                      fm.highlight
                        ? 'bg-amber-100/80 border-amber-300'
                        : 'bg-amber-50/50 border-amber-200/80'
                    }`}
                  >
                    <span className="text-xs text-slate-600 font-body">{fm.label}</span>
                    <span
                      className={`font-display text-base font-bold ${
                        fm.highlight ? 'text-amber-800 font-extrabold' : 'text-slate-900'
                      }`}
                    >
                      {fm.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Margin Guarantee Pill */}
              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-slate-600 font-body font-semibold block">
                    Projected Profit Ratio
                  </span>
                  <span className={`font-display text-xl font-extrabold ${current.marginColor}`}>
                    {current.profitMargin}
                  </span>
                </div>
                <div className="h-9 w-9 rounded-xl bg-amber-200/60 flex items-center justify-center text-amber-800">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-amber-200/60 flex items-center justify-between">
              <Button
                onClick={() => navigate('/calculator')}
                size="sm"
                className="w-full gap-2 gradient-primary text-primary-foreground font-semibold text-xs font-body shadow-gold-glow"
              >
                <span>Calibrate This in Calculator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* SYMMETRICAL 4-STAGE SELECTOR CAROUSEL TABS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto pt-4">
          {METAMORPHOSIS_STAGES.map((st) => {
            const isSelected = st.index === activeStage;
            return (
              <button
                key={st.index}
                type="button"
                onClick={() => {
                  setActiveStage(st.index);
                  setIsAutoPlaying(false);
                }}
                className={`p-4 text-left rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                  isSelected
                    ? 'bg-amber-100/90 border-amber-500 shadow-lg shadow-amber-500/15 scale-[1.02]'
                    : 'bg-white/85 border-amber-200/80 hover:border-amber-400 hover:bg-amber-50/60 shadow-sm'
                }`}
              >
                {/* Active Progress Bar with Glowing Tip Bead */}
                {isSelected && (
                  <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-amber-200/50 overflow-hidden">
                    <motion.div
                      key={`prog-${activeStage}-${isAutoPlaying}`}
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: isAutoPlaying ? 4.5 : 0.4, ease: isAutoPlaying ? 'linear' : 'easeOut' }}
                      className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-500 relative"
                    >
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#b8860b]" />
                    </motion.div>
                  </div>
                )}
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-amber-800 font-body">
                    Phase 0{st.index + 1}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: isSelected ? '#b8860b' : 'transparent' }} />
                </div>
                <span className="font-display font-bold text-sm sm:text-base text-slate-900 block truncate">
                  {st.badge}
                </span>
                <span className="text-[11px] text-slate-600 font-body block truncate mt-0.5 font-medium">
                  {st.index === 0 ? 'Ballroom & Rigging' : st.index === 1 ? '5-Course Feast' : st.index === 2 ? 'Bulk KG & Toast' : 'P&L Margins'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

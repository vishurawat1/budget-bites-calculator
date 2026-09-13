import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import { BanquetMorphGraphic, BANQUET_MORPH_STAGES } from './BanquetMorphGraphic';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, ChevronRight } from 'lucide-react';

export const ScrollMorphSection: React.FC = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeStage, setActiveStage] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      // Map scroll 0 -> 1 to stages 0 -> 3
      if (latest < 0.25) {
        setActiveStage(0);
      } else if (latest < 0.5) {
        setActiveStage(1);
      } else if (latest < 0.75) {
        setActiveStage(2);
      } else {
        setActiveStage(3);
      }
    });
  }, [scrollYProgress]);

  const stage = BANQUET_MORPH_STAGES[activeStage] || BANQUET_MORPH_STAGES[0];

  return (
    <section
      ref={containerRef}
      className="relative z-10 py-16 sm:py-24 border-b border-border/60 bg-gradient-to-b from-transparent via-muted/20 to-transparent"
    >
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-600 dark:text-amber-400 text-xs font-semibold font-body tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Scroll Metamorphosis</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground">
            The Living Architecture of a Banquet
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-body">
            Watch how every physical dimension of your celebration seamlessly reshapes into financial precision.
          </p>
        </div>

        {/* Morphing Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-6xl mx-auto">
          {/* Left Column: Morphing Central Graphic (Sticky in Desktop) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center p-8 sm:p-12 rounded-3xl glass-card border border-amber-500/25 relative overflow-hidden shadow-2xl">
            {/* Ambient Background Blur Spot */}
            <div className="absolute -top-16 -left-16 w-56 h-56 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="text-center mb-4">
              <span className="text-[11px] uppercase tracking-widest text-amber-600 dark:text-amber-400 font-semibold font-body">
                Metamorphic Reshaping Engine
              </span>
            </div>

            {/* The Morphing Visual Graphic */}
            <BanquetMorphGraphic
              currentStage={activeStage}
              onSelectStage={(idx) => setActiveStage(idx)}
              className="w-full max-w-sm aspect-square"
            />

            {/* Stage Indicator Pills */}
            <div className="grid grid-cols-4 gap-2 w-full mt-6 pt-6 border-t border-border/60">
              {BANQUET_MORPH_STAGES.map((s) => {
                const isActive = activeStage === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveStage(s.id)}
                    className={`py-2 px-1 text-center rounded-xl text-xs font-body transition-all ${
                      isActive
                        ? 'bg-amber-500/15 border border-amber-500 text-foreground font-semibold shadow-sm'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-transparent'
                    }`}
                  >
                    <span className="block font-display text-sm font-bold">0{s.id + 1}</span>
                    <span className="text-[10px] truncate block opacity-80">
                      {s.id === 0 ? 'Venue' : s.id === 1 ? 'Feast' : s.id === 2 ? 'Sweets' : 'Finance'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic Stage Content & Metamorphic Story */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="p-8 sm:p-10 rounded-3xl glass-card border border-amber-500/20 space-y-6 shadow-xl"
            >
              {/* Stage Tag */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-amber-600 dark:text-amber-400 uppercase font-body">
                  {stage.tag}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-body">
                  Phase 0{stage.id + 1} of 04
                </span>
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-2">
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                  {stage.title}
                </h3>
                <p className="text-sm font-medium text-amber-600/90 dark:text-amber-400/90 font-body">
                  {stage.subtitle}
                </p>
              </div>

              {/* Detail Paragraph */}
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                {stage.detail}
              </p>

              {/* Key Metric Highlight Card */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-body block">
                    {stage.metricLabel}
                  </span>
                  <span className="font-display text-2xl font-bold text-foreground">
                    {stage.metricValue}
                  </span>
                </div>
                <div className="h-10 w-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-500">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <Button
                  onClick={() => navigate('/calculator')}
                  className="w-full sm:w-auto h-11 px-6 gap-2 gradient-primary text-primary-foreground font-semibold rounded-xl text-xs font-body shadow-gold-glow"
                >
                  <span>Simulate This Phase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
                <button
                  type="button"
                  onClick={() => setActiveStage((prev) => (prev + 1) % BANQUET_MORPH_STAGES.length)}
                  className="text-xs text-muted-foreground hover:text-foreground font-body flex items-center gap-1 py-2 px-3"
                >
                  <span>Next Transformation</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

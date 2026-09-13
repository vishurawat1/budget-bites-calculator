import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import {
  GrandChandelier,
  GourmetCloche,
  ChampagneFlutes,
  BanquetArch,
  MithaiPlatterIllustration,
  HospitalityBellIllustration,
} from '@/components/landing/BanquetGraphics';
import { BanquetCanvasBackground } from '@/components/landing/BanquetCanvasBackground';
import { ParallaxBanquetLayer } from '@/components/landing/ParallaxBanquetLayer';
import { StickyScrollMetamorphosis } from '@/components/landing/StickyScrollMetamorphosis';
import { BanquetMoodController, BANQUET_MOODS, BanquetMood } from '@/components/landing/BanquetMoodController';
import { MenuTastingFlight } from '@/components/landing/MenuTastingFlight';
import { ProposalPreviewModal } from '@/components/landing/ProposalPreviewModal';
import { InteractivePlateSimulator } from '@/components/landing/InteractivePlateSimulator';
import { Button } from '@/components/ui/button';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Utensils,
  Building2,
  Calendar,
  Layers,
  Download,
  Flame,
  ShieldCheck,
  ChevronRight,
  Heart,
  FileText,
  Sliders,
  Award,
} from 'lucide-react';

const Landing: React.FC = () => {
  const navigate = useNavigate();
  const [currentMood, setCurrentMood] = useState<BanquetMood>(BANQUET_MOODS[0]);
  const [isProposalModalOpen, setIsProposalModalOpen] = useState<boolean>(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground selection:bg-amber-400/30 selection:text-amber-200 overflow-x-hidden relative transition-colors duration-700"
      style={{
        backgroundImage: currentMood.bgGradient,
      }}
    >
      {/* 60FPS Golden Dust & Mouse Spotlight Canvas */}
      <BanquetCanvasBackground accentColor={currentMood.accent} />

      {/* High-Motion Scroll Parallax Banquet Layer */}
      <ParallaxBanquetLayer />

      {/* Floating Proposal Modal */}
      <ProposalPreviewModal
        isOpen={isProposalModalOpen}
        onClose={() => setIsProposalModalOpen(false)}
        onLaunchCalculator={() => navigate('/calculator')}
      />

      {/* Luxury Minimalist Header / Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-amber-500/20 bg-background/85 backdrop-blur-xl transition-all">
        <div className="container flex h-20 items-center justify-between gap-4">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/30 shadow-soft group-hover:border-amber-500/60 transition-all">
              <Sparkles className="h-5 w-5 text-amber-500 transition-transform group-hover:scale-110" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-bold text-foreground tracking-tight">
                  KS Farms
                </span>
                <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/25">
                  Banquet OS
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-body font-medium hidden sm:block">
                Banquet Hall & Plate Budget Precision
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium font-body text-muted-foreground">
            <button
              onClick={() => scrollToSection('metamorphosis')}
              className="hover:text-amber-500 transition-colors cursor-pointer"
            >
              Metamorphosis
            </button>
            <button
              onClick={() => scrollToSection('simulator')}
              className="hover:text-amber-500 transition-colors cursor-pointer"
            >
              Plate Simulator
            </button>
            <button
              onClick={() => scrollToSection('tasting')}
              className="hover:text-amber-500 transition-colors cursor-pointer"
            >
              Menu Margins
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="hover:text-amber-500 transition-colors cursor-pointer"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('venues')}
              className="hover:text-amber-500 transition-colors cursor-pointer"
            >
              Venue
            </button>
          </nav>

          {/* Auth / Action CTAs */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsProposalModalOpen(true)}
              className="hidden lg:flex items-center gap-1.5 text-xs font-body text-amber-600 dark:text-amber-400 hover:underline px-2 py-1"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Sample Proposal</span>
            </button>

            <SignedIn>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/dashboard')}
                className="gap-2 border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 font-body"
              >
                <span>My Budgets</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
              <UserButton />
            </SignedIn>

            <SignedOut>
              <SignInButton mode="modal">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground font-body"
                >
                  Sign In
                </Button>
              </SignInButton>
              <Button
                onClick={() => navigate('/calculator')}
                size="sm"
                className="gap-2 gradient-primary text-primary-foreground font-semibold rounded-xl shadow-gold-glow hover:opacity-95 transition-all font-body"
              >
                <span>Launch Calculator</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </SignedOut>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-12 pb-20 sm:pt-20 sm:pb-28 container">
        {/* Architectural Archway Vector Backdrop */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-full max-w-4xl pointer-events-none opacity-35">
          <BanquetArch className="h-28 w-full" />
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Top Pill Tag */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-600 dark:text-amber-400 text-xs sm:text-sm font-medium font-body shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>The Premier Operating System for Luxury Banquet Halls</span>
          </motion.div>

          {/* Mesmerising Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.08]"
          >
            Where Grand Hospitality Meets{' '}
            <span className="text-gold-gradient block sm:inline">
              Flawless Plate Economics.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-xl text-muted-foreground font-body max-w-2xl mx-auto leading-relaxed"
          >
            Architected specifically for banquet estates, wedding lawns, and luxury caterers.
            Calculate per-plate profitability, engineer opulent multi-course dining, and master multi-day gala expenses with mesmerising simplicity.
          </motion.p>

          {/* Ballroom Mood & Lighting Switcher Console */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="pt-2 flex justify-center"
          >
            <BanquetMoodController
              currentMoodId={currentMood.id}
              onChangeMood={(m) => setCurrentMood(m)}
            />
          </motion.div>

          {/* Primary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Button
              onClick={() => navigate('/calculator')}
              size="lg"
              className="w-full sm:w-auto h-13 px-8 gap-2 text-base font-semibold rounded-2xl gradient-primary text-primary-foreground shadow-gold-glow hover:scale-[1.02] transition-all font-body"
            >
              <span>Launch Banquet Calculator</span>
              <ArrowRight className="w-4 h-4" />
            </Button>

            <Button
              onClick={() => scrollToSection('metamorphosis')}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto h-13 px-7 gap-2 text-base font-medium rounded-2xl border-amber-500/30 hover:bg-amber-500/10 text-foreground font-body backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Explore Metamorphosis</span>
            </Button>
          </motion.div>
        </div>

        {/* Rotating Sacred Geometry / Astrolabe Mandala in Hero Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] pointer-events-none opacity-25 -z-10">
          <svg viewBox="0 0 400 400" fill="none" className="w-full h-full animate-spin-slow text-amber-500/40">
            <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" fill="none" />
            <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1.2" fill="none" />
            <circle cx="200" cy="200" r="110" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" fill="none" />
            <polygon points="200,10 390,200 200,390 10,200" stroke="currentColor" strokeWidth="0.8" fill="none" />
            <polygon points="200,50 350,200 200,350 50,200" stroke="currentColor" strokeWidth="0.6" fill="none" />
            <line x1="200" y1="10" x2="200" y2="390" stroke="currentColor" strokeWidth="0.6" />
            <line x1="10" y1="200" x2="390" y2="200" stroke="currentColor" strokeWidth="0.6" />
          </svg>
        </div>

        {/* Hero Visual Showcase: Minimalist Animated Banquet Composition */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 sm:mt-20 relative max-w-5xl mx-auto"
        >
          {/* Floating Live Badges */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:flex items-center gap-2 absolute -left-8 top-1/3 px-4 py-2 rounded-2xl bg-white/95 border border-amber-300 shadow-xl text-xs font-semibold font-body text-slate-800 z-20 backdrop-blur-md"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Live Cloche Yield: 98.4%</span>
          </motion.div>

          <motion.div
            animate={{ y: [6, -6, 6] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:flex items-center gap-2 absolute -right-8 top-1/4 px-4 py-2 rounded-2xl bg-white/95 border border-amber-300 shadow-xl text-xs font-semibold font-body text-slate-800 z-20 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Granular Ingredient P&L</span>
          </motion.div>

          <div className="relative rounded-3xl p-6 sm:p-12 glass-card shadow-2xl overflow-hidden border border-amber-300/80 bg-white/85 backdrop-blur-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {/* Left Column: Chandelier & Banquet Illumination */}
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-between text-center p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-white to-amber-50/60 border border-amber-200/90 shadow-[0_10px_28px_-6px_rgba(184,134,11,0.1)] hover:border-amber-400 hover:shadow-[0_18px_40px_-6px_rgba(184,134,11,0.22)] transition-all cursor-pointer group"
              >
                <div className="w-full h-48 flex items-center justify-center">
                  <GrandChandelier className="w-44 h-48 sm:w-48 sm:h-48" />
                </div>
                <div className="mt-4">
                  <span className="font-display font-bold text-lg text-slate-900 block group-hover:text-amber-800 transition-colors">
                    Grand Ballroom Ambiance
                  </span>
                  <span className="text-xs text-slate-600 font-body">
                    Stage, Chandeliers & Venue Logistical Overhead
                  </span>
                </div>
              </motion.div>

              {/* Middle Column: Gourmet Fine Dining Cloche */}
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-between text-center p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-white to-amber-50/60 border border-amber-200/90 shadow-[0_10px_28px_-6px_rgba(184,134,11,0.1)] hover:border-amber-400 hover:shadow-[0_18px_40px_-6px_rgba(184,134,11,0.22)] transition-all cursor-pointer group"
              >
                <div className="w-full h-48 flex items-center justify-center">
                  <GourmetCloche className="w-36 h-36 sm:w-40 sm:h-40" />
                </div>
                <div className="mt-4">
                  <span className="font-display font-bold text-lg text-slate-900 block group-hover:text-amber-800 transition-colors">
                    Dynamic Plate Costing
                  </span>
                  <span className="text-xs text-slate-600 font-body">
                    Live cost price vs selling rate per guest
                  </span>
                </div>
              </motion.div>

              {/* Right Column: Toast & Celebratory Flutes */}
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-between text-center p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-white to-amber-50/60 border border-amber-200/90 shadow-[0_10px_28px_-6px_rgba(184,134,11,0.1)] hover:border-amber-400 hover:shadow-[0_18px_40px_-6px_rgba(184,134,11,0.22)] transition-all cursor-pointer group"
              >
                <div className="w-full h-48 flex items-center justify-center">
                  <ChampagneFlutes className="w-36 h-36 sm:w-40 sm:h-40" />
                </div>
                <div className="mt-4">
                  <span className="font-display font-bold text-lg text-slate-900 block group-hover:text-amber-800 transition-colors">
                    Beverages & Confectionery
                  </span>
                  <span className="text-xs text-slate-600 font-body">
                    Dual-mode bulk KG sweets & cocktail counters
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Floating Metric Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-amber-200/80 text-center">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-amber-800">
                  ₹450 - ₹2,500+
                </div>
                <div className="text-xs text-slate-600 font-body mt-0.5 font-medium">
                  Plate Cost Flexibility
                </div>
              </div>

              <div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  100% Granular
                </div>
                <div className="text-xs text-slate-600 font-body mt-0.5 font-medium">
                  Ingredient & Margin Tracking
                </div>
              </div>

              <div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Multi-Day
                </div>
                <div className="text-xs text-slate-600 font-body mt-0.5 font-medium">
                  Haldi, Sangeet & Reception
                </div>
              </div>

              <div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-700">
                  Instant PDF
                </div>
                <div className="text-xs text-slate-600 font-body mt-0.5 font-medium">
                  Client Proposal Quotation
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SCROLL METAMORPHOSIS SECTION (AUTOMATIC ELEMENT RESHAPING PINNED SCROLL) */}
      <div id="metamorphosis">
        <StickyScrollMetamorphosis />
      </div>

      {/* INTERACTIVE SIMULATOR SECTION */}
      <section id="simulator" className="relative z-10 py-20 bg-muted/30 border-b border-border/60">
        <div className="container space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-body">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Hospitality Economics</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground">
              Simulate Any Event Size & Feast Menu
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground font-body">
              Adjust guest counts, banquet tiers, and logistical extras below to observe real-time cost shifts and projected banquet margins.
            </p>
          </div>

          <InteractivePlateSimulator />
        </div>
      </section>

      {/* MENU TASTING FLIGHT & MARGIN BAROMETER */}
      <section id="tasting" className="relative z-10 py-20 border-b border-border/60">
        <div className="container">
          <MenuTastingFlight />
        </div>
      </section>

      {/* BANQUET SERVICES & HALL MODULES */}
      <section id="services" className="relative z-10 py-24 container space-y-16">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-body">
            <Building2 className="w-3.5 h-3.5" />
            <span>Comprehensive Banquet Modules</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground">
            Engineered for Every Dimension of Banquet Operations
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-body">
            From the grand chandeliered ballroom to the back-of-house commercial kitchen, manage all revenue and cost centers with surgical clarity.
          </p>
        </div>

        {/* 6 Grid Cards with Minimalist Graphics and Scroll InView Motion */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Card 1: Ballroom & Lawn Venues */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="p-8 rounded-3xl glass-card hover:border-amber-500/50 transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:scale-105 transition-transform">
                <Building2 className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Ballroom & Lawn Estates
              </h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                Seamlessly track hall rentals, stage & mandap setups, floral decor, lighting rigs, generator fuel, and security logistics in one unified dashboard.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-border/60 flex items-center gap-2 text-xs font-medium text-amber-600 dark:text-amber-400 font-body">
              <span>Included in Venue Expenses</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </motion.div>

          {/* Card 2: Gourmet Catering & Plate Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="p-8 rounded-3xl glass-card hover:border-amber-500/50 transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:scale-105 transition-transform">
                <Utensils className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Gourmet Feast Menus
              </h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                Build bespoke multi-course menus across breakfast, lunch, high-tea, starters, and dinner. Distinguish cost prices from selling prices to protect your margins.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-border/60 flex items-center gap-2 text-xs font-medium text-amber-600 dark:text-amber-400 font-body">
              <span>Automatic Per-Plate Pricing</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </motion.div>

          {/* Card 3: Artisanal Mithai & Live Dessert Station */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="p-8 rounded-3xl glass-card hover:border-amber-500/50 transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:scale-105 transition-transform">
                <MithaiPlatterIllustration className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Mithai & Confectionery Station
              </h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                Dual-mode confectionery engine: manage per-guest dessert servings alongside bulk kilogram purchases for VIP take-home gift hampers and live jalebi counters.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-border/60 flex items-center gap-2 text-xs font-medium text-amber-600 dark:text-amber-400 font-body">
              <span>Per-Plate & Bulk KG Dual Mode</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </motion.div>

          {/* Card 4: Staffing & Gas Logistics */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 rounded-3xl glass-card hover:border-amber-500/50 transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:scale-105 transition-transform">
                <HospitalityBellIllustration className="w-8 h-8" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Hospitality Crew & Gas Overheads
              </h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                Never lose money on hidden kitchen expenses. Calibrate commercial gas cylinder counts, steward wages, chef fees, and smart food wastage percentages.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-border/60 flex items-center gap-2 text-xs font-medium text-amber-600 dark:text-amber-400 font-body">
              <span>Wastage & Utility Buffers</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </motion.div>

          {/* Card 5: Multi-Day Wedding Orchestration */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 rounded-3xl glass-card hover:border-amber-500/50 transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:scale-105 transition-transform">
                <Calendar className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Multi-Day Grand Celebrations
              </h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                Indian weddings and luxury galas span multiple days. Easily schedule Day 1 Mehendi, Day 2 Sangeet, and Day 3 Wedding Feast with distinct guest counts and menus.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-border/60 flex items-center gap-2 text-xs font-medium text-amber-600 dark:text-amber-400 font-body">
              <span>Unlimited Day Cascades</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </motion.div>

          {/* Card 6: Client Proposal & 1-Click PDF */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-8 rounded-3xl glass-card hover:border-amber-500/50 transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:scale-105 transition-transform">
                <Download className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Client Proposals & PDF Export
              </h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                Generate clean, branded PDF quotations in one click. Impress wedding families and corporate planners with transparent, elegant itemized proposals.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-border/60 flex items-center gap-2 text-xs font-medium text-amber-600 dark:text-amber-400 font-body">
              <button
                type="button"
                onClick={() => setIsProposalModalOpen(true)}
                className="hover:underline flex items-center gap-1"
              >
                <span>Preview Sample Proposal</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* THE BANQUET ADVANTAGE COMPARISON */}
      <section id="advantage" className="relative z-10 py-20 bg-muted/30 border-y border-border/60">
        <div className="container max-w-5xl space-y-12">
          <div className="text-center space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground">
              Why Premier Venues Retire Spreadsheets
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground font-body max-w-2xl mx-auto">
              Comparing outdated manual estimations with the precision of Budget & Bites Banquet OS.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* The Old Way */}
            <div className="p-8 rounded-3xl bg-destructive/5 border border-destructive/20 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center font-bold">
                  ✕
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Traditional Spreadsheets & Guesswork
                  </h3>
                  <p className="text-xs text-muted-foreground font-body">Prone to margin leakage</p>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-muted-foreground font-body">
                <li className="flex items-start gap-2.5">
                  <span className="text-destructive font-bold mt-0.5">•</span>
                  <span>Per-plate selling prices disconnected from actual kitchen ingredient costs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-destructive font-bold mt-0.5">•</span>
                  <span>Forgotten gas cylinder costs and service staff overtime that eat profits.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-destructive font-bold mt-0.5">•</span>
                  <span>Unformatted, ugly text quotes that fail to inspire confidence in clients.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-destructive font-bold mt-0.5">•</span>
                  <span>Messy multi-day revisions spread across WhatsApp messages and loose notebooks.</span>
                </li>
              </ul>
            </div>

            {/* The Budget & Bites Way */}
            <div className="p-8 rounded-3xl glass-card border-amber-500/30 space-y-5 shadow-lg shadow-amber-500/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
                  ✓
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    Budget & Bites Banquet Intelligence
                  </h3>
                  <p className="text-xs text-amber-600 dark:text-amber-400 font-body font-medium">
                    Flawless hospitality accounting
                  </p>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-foreground font-body">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Real-time dynamic plate cost, total budget, and target margin calculations.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Integrated bulk KG mithai counter and configurable kitchen wastage buffers.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Instant, elegant PDF export ready to present to high-net-worth clients.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Cloud MongoDB database sync with Clerk authentication and role security.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* VENUE SHOWCASE & CLIENT TESTIMONIAL */}
      <section id="venues" className="relative z-10 py-24 container">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Visual Showcase of Banquet Hall */}
          <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 shadow-2xl group">
            <img
              src="/banquet_grand_ballroom.jpg"
              alt="KS Farms Grand Luxury Banquet Ballroom"
              className="w-full h-80 sm:h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent flex flex-col justify-end p-6 sm:p-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-medium font-body w-fit mb-3">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Featured Banquet Venue</span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-white drop-shadow-md">
                The Grand Crystal Ballroom at KS Farms
              </h3>
              <p className="text-xs sm:text-sm text-neutral-200 font-body max-w-xl mt-1 drop-shadow-sm">
                Up to 1,500 guests, cathedral arched architecture, crystal grand chandeliers, and integrated multi-course gourmet banqueting.
              </p>
            </div>
          </div>

          {/* Testimonial Card */}
          <div className="rounded-3xl p-8 sm:p-12 glass-card border-amber-500/30 relative overflow-hidden text-center space-y-6">
            <div className="w-12 h-12 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
              <Heart className="w-6 h-6" />
            </div>

            <blockquote className="font-display text-2xl sm:text-3xl text-foreground font-medium leading-relaxed italic max-w-3xl mx-auto">
              &ldquo;Budget & Bites completely revolutionized our banquet operations at KS Farms. We can now present a wedding family with an exact, beautifully itemized 3-day plate quote in under five minutes. Our margins are protected and clients love the transparency.&rdquo;
            </blockquote>

            <div className="pt-2">
              <div className="font-display text-lg font-bold text-foreground">
                KS Farms Estate & Banquets
              </div>
              <div className="text-xs text-amber-600 dark:text-amber-400 font-body">
                Premier Luxury Wedding & Event Destination
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="relative z-10 py-16 container">
        <div className="max-w-4xl mx-auto p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-amber-500/15 via-amber-400/10 to-amber-600/15 border border-amber-500/40 text-center space-y-6 backdrop-blur-xl shadow-2xl">
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground">
            Ready to Elevate Your Banquet Hall's Finances?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground font-body max-w-xl mx-auto">
            Experience the harmony of grand hospitality and mathematical precision. Start crafting your next event estimate today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Button
              onClick={() => navigate('/calculator')}
              size="lg"
              className="w-full sm:w-auto h-13 px-8 gap-2 text-base font-semibold rounded-2xl gradient-primary text-primary-foreground shadow-gold-glow hover:scale-[1.02] transition-all font-body"
            >
              <span>Launch Calculator Now</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <button
              type="button"
              onClick={() => setIsProposalModalOpen(true)}
              className="w-full sm:w-auto h-13 px-7 rounded-2xl border border-amber-500/30 text-foreground font-body hover:bg-amber-500/10 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
            >
              <FileText className="w-4 h-4 text-amber-500" />
              <span>Preview Sample Proposal</span>
            </button>
          </div>
        </div>
      </section>

      {/* MINIMALIST LUXURY FOOTER */}
      <footer className="relative z-10 py-12 border-t border-border/60 bg-card/40 backdrop-blur-md">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display text-lg font-bold text-foreground">
                KS Farms Banquet OS
              </span>
              <p className="text-[11px] text-muted-foreground font-body">
                The Intelligent Event Budget & Plate Cost Simulator
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-muted-foreground font-body">
            <button onClick={() => scrollToSection('metamorphosis')} className="hover:text-foreground transition-colors">
              Metamorphosis
            </button>
            <button onClick={() => scrollToSection('simulator')} className="hover:text-foreground transition-colors">
              Plate Simulator
            </button>
            <button onClick={() => scrollToSection('tasting')} className="hover:text-foreground transition-colors">
              Menu Margins
            </button>
            <button onClick={() => scrollToSection('services')} className="hover:text-foreground transition-colors">
              Services
            </button>
            <Link to="/calculator" className="hover:text-foreground transition-colors">
              Calculator
            </Link>
            <Link to="/admin" className="hover:text-foreground transition-colors">
              Admin
            </Link>
          </div>

          <div className="text-xs text-muted-foreground font-body flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>All Systems Operational</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;

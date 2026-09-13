import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlateBreakdownRing, BreakdownSegment } from './BanquetGraphics';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Users, Sparkles, ChevronRight, Award, Flame, Utensils, Building2 } from 'lucide-react';

interface BanquetTier {
  id: string;
  name: string;
  subtitle: string;
  basePlateRate: number;
  badge: string;
  features: string[];
}

const BANQUET_TIERS: BanquetTier[] = [
  {
    id: 'silver',
    name: 'Silver Soirée',
    subtitle: 'Essential Elegance',
    basePlateRate: 650,
    badge: 'Popular for Receptions',
    features: ['3-Course Feast Menu', '2 Signature Sweets', 'Welcome Mocktails', 'Standard Cutlery Setup'],
  },
  {
    id: 'royal',
    name: 'Royal Gold',
    subtitle: 'Grand Celebration',
    basePlateRate: 1150,
    badge: 'Most Preferred',
    features: ['5-Course Royal Feast', 'Live Chaat & Starter Stations', '4 Luxury Artisanal Desserts', 'Complete Hospitality Crew'],
  },
  {
    id: 'imperial',
    name: 'Imperial Gala',
    subtitle: 'Ultra Luxury Estate',
    basePlateRate: 1850,
    badge: 'Bespoke Luxury',
    features: ['Global Multi-Cuisine Spread', 'Live Tawa Mithai & Flambé Counter', '6 Signature Confections', 'Butler Service & VIP Lounges'],
  },
];

export const InteractivePlateSimulator: React.FC = () => {
  const navigate = useNavigate();
  const [guests, setGuests] = useState<number>(350);
  const [selectedTierId, setSelectedTierId] = useState<string>('royal');
  const [days, setDays] = useState<number>(1);
  const [includeLiveSweets, setIncludeLiveSweets] = useState<boolean>(true);
  const [includeVenueRental, setIncludeVenueRental] = useState<boolean>(true);
  const [includeServiceCrew, setIncludeServiceCrew] = useState<boolean>(true);

  const selectedTier = useMemo(
    () => BANQUET_TIERS.find((t) => t.id === selectedTierId) || BANQUET_TIERS[1],
    [selectedTierId]
  );

  // Dynamic calculations
  const cateringCost = useMemo(() => {
    return guests * selectedTier.basePlateRate * days;
  }, [guests, selectedTier, days]);

  const sweetsCost = useMemo(() => {
    return includeLiveSweets ? guests * 140 * days : 0;
  }, [includeLiveSweets, guests, days]);

  const venueCost = useMemo(() => {
    return includeVenueRental ? 125000 * days : 0;
  }, [includeVenueRental, days]);

  const hospitalityGasCost = useMemo(() => {
    const crewCost = includeServiceCrew ? guests * 85 * days : 0;
    const gasCost = 12000 * days;
    return crewCost + gasCost;
  }, [includeServiceCrew, guests, days]);

  const totalEventCost = cateringCost + sweetsCost + venueCost + hospitalityGasCost;
  const effectivePerPlate = Math.round(totalEventCost / (guests * days));
  const estimatedProfitMargin = Math.round(((totalEventCost * 0.32) / totalEventCost) * 100);

  const segments: BreakdownSegment[] = useMemo(() => {
    if (totalEventCost === 0) return [];
    return [
      {
        name: 'Gourmet Catering',
        amount: cateringCost,
        percentage: Math.round((cateringCost / totalEventCost) * 100),
        color: '#d4af37', // Gold
      },
      {
        name: 'Ballroom & Venue',
        amount: venueCost,
        percentage: Math.round((venueCost / totalEventCost) * 100),
        color: '#f59e0b', // Amber
      },
      {
        name: 'Live Mithai & Sweets',
        amount: sweetsCost,
        percentage: Math.round((sweetsCost / totalEventCost) * 100),
        color: '#ec4899', // Rose/Pink
      },
      {
        name: 'Staff, Gas & Utilities',
        amount: hospitalityGasCost,
        percentage: Math.max(1, 100 - (
          Math.round((cateringCost / totalEventCost) * 100) +
          Math.round((venueCost / totalEventCost) * 100) +
          Math.round((sweetsCost / totalEventCost) * 100)
        )),
        color: '#10b981', // Emerald
      },
    ];
  }, [cateringCost, venueCost, sweetsCost, hospitalityGasCost, totalEventCost]);

  const handleLaunchEstimate = () => {
    navigate('/calculator');
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto rounded-3xl p-6 sm:p-10 bg-card/60 backdrop-blur-2xl border border-amber-500/25 shadow-2xl shadow-amber-950/10">
      {/* Subtle top badge */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border/60">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/30">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground">
              Live Banquet Plate & Budget Simulator
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground font-body">
              Instant estimation tailored for grand banquet halls and royal wedding catering.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs px-3 py-1.5 rounded-full font-medium font-body border border-amber-500/20">
          <Award className="w-3.5 h-3.5" />
          <span>Real-time Dynamic Margin Simulator</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Left Column: Interactive Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* Guest Count Slider */}
          <div className="p-5 rounded-2xl bg-background/50 border border-border/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold flex items-center gap-2 text-foreground">
                <Users className="w-4 h-4 text-amber-500" />
                Expected Guests
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold font-display text-amber-600 dark:text-amber-400">
                  {guests.toLocaleString()}
                </span>
                <span className="text-xs text-muted-foreground font-body">attendees</span>
              </div>
            </div>

            <Slider
              value={[guests]}
              min={50}
              max={1500}
              step={25}
              onValueChange={(val) => setGuests(val[0])}
              className="py-2"
            />

            {/* Quick Guest Presets */}
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] text-muted-foreground">Quick Presets:</span>
              {[150, 300, 500, 800, 1200].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setGuests(preset)}
                  className={`text-xs px-2.5 py-1 rounded-md transition-colors ${
                    guests === preset
                      ? 'bg-amber-500 text-primary-foreground font-semibold'
                      : 'bg-muted/70 text-muted-foreground hover:bg-muted'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Banquet Packages Tier Selection */}
          <div className="space-y-3">
            <label className="text-sm font-semibold flex items-center gap-2 text-foreground">
              <Utensils className="w-4 h-4 text-amber-500" />
              Select Banquet Catering Tier
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {BANQUET_TIERS.map((tier) => {
                const isSelected = tier.id === selectedTierId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`text-left p-4 rounded-2xl transition-all duration-300 relative border ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500 shadow-md shadow-amber-500/10'
                        : 'bg-background/40 border-border/70 hover:border-amber-500/40 hover:bg-background/70'
                    }`}
                  >
                    <div className="text-[10px] uppercase tracking-wider font-semibold text-amber-600 dark:text-amber-400 mb-1">
                      {tier.badge}
                    </div>
                    <div className="font-display font-bold text-lg text-foreground leading-tight">
                      {tier.name}
                    </div>
                    <div className="text-xs text-muted-foreground mb-3">{tier.subtitle}</div>
                    <div className="flex items-baseline gap-1 mt-auto">
                      <span className="text-xl font-bold font-display text-foreground">
                        ₹{tier.basePlateRate}
                      </span>
                      <span className="text-[11px] text-muted-foreground font-body">/ plate</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Event Duration & Addons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Duration */}
            <div className="p-4 rounded-2xl bg-background/50 border border-border/80 space-y-2">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Event Duration
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDays(d)}
                    className={`flex-1 py-2 text-xs font-medium rounded-xl border transition-all ${
                      days === d
                        ? 'bg-amber-500 text-primary-foreground border-amber-500 font-semibold'
                        : 'bg-background border-border text-foreground hover:bg-muted'
                    }`}
                  >
                    {d} {d === 1 ? 'Day Gala' : 'Days Celebration'}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Addons Toggle Buttons */}
            <div className="p-4 rounded-2xl bg-background/50 border border-border/80 space-y-2">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Banquet Service Add-ons
              </label>
              <div className="flex flex-col gap-1.5">
                <label className="flex items-center gap-2 text-xs text-foreground cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeLiveSweets}
                    onChange={(e) => setIncludeLiveSweets(e.target.checked)}
                    className="rounded text-amber-600 focus:ring-amber-500 w-3.5 h-3.5"
                  />
                  <span>Live Mithai & Confectionery Station</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-foreground cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeVenueRental}
                    onChange={(e) => setIncludeVenueRental(e.target.checked)}
                    className="rounded text-amber-600 focus:ring-amber-500 w-3.5 h-3.5"
                  />
                  <span>Grand Ballroom & Lawn Venue Rental</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-foreground cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeServiceCrew}
                    onChange={(e) => setIncludeServiceCrew(e.target.checked)}
                    className="rounded text-amber-600 focus:ring-amber-500 w-3.5 h-3.5"
                  />
                  <span>Hospitality Captains & Commercial Gas</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Ring Breakdown & Total Figures */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-gradient-to-b from-amber-500/5 to-transparent border border-amber-500/20">
          <div>
            {/* Visual Ring */}
            <div className="flex justify-center my-2">
              <PlateBreakdownRing
                segments={segments}
                totalCost={totalEventCost}
                perPlateCost={effectivePerPlate}
                className="w-56 h-56 sm:w-60 sm:h-60"
              />
            </div>

            {/* Segment Legend Bars */}
            <div className="space-y-2.5 my-4">
              {segments.map((seg, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs font-body">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="text-muted-foreground">{seg.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">
                      ₹{seg.amount.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] text-muted-foreground w-8 text-right">
                      {seg.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Card Total & Action */}
          <div className="pt-4 border-t border-border/80 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-muted-foreground font-body">Total Estimated Budget</span>
                <div className="font-display text-3xl font-bold text-foreground">
                  ₹{totalEventCost.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="text-right">
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 inline-block">
                  ~{estimatedProfitMargin}% Target Margin
                </span>
                <div className="text-[11px] text-muted-foreground mt-1">
                  for {guests} guests across {days} {days === 1 ? 'day' : 'days'}
                </div>
              </div>
            </div>

            <Button
              onClick={handleLaunchEstimate}
              className="w-full h-12 gap-2 text-sm font-semibold rounded-xl gradient-primary text-primary-foreground shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all group"
            >
              <span>Launch Full Banquet Calculator</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

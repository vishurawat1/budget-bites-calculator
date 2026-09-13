import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Sparkles, ChevronRight, Award, Flame } from 'lucide-react';
import { GourmetCloche, MithaiPlatterIllustration } from './BanquetGraphics';

interface TastingDish {
  id: string;
  name: string;
  category: 'starters' | 'mains' | 'desserts' | 'beverages';
  categoryLabel: string;
  costPrice: number;
  sellingPrice: number;
  description: string;
  chefNote: string;
}

const TASTING_DISHES: TastingDish[] = [
  {
    id: 'd1',
    name: 'Truffle & Saffron Paneer Tikka',
    category: 'starters',
    categoryLabel: 'Royal Appetizer',
    costPrice: 42,
    sellingPrice: 120,
    description: 'Charcoal-smoked artisanal cottage cheese infused with Kashmiri saffron & black summer truffle.',
    chefNote: 'High visual appeal, 65% profit margin.',
  },
  {
    id: 'd2',
    name: 'Slow-Simmered Dal Makhani Imperial',
    category: 'mains',
    categoryLabel: 'Heritage Entree',
    costPrice: 22,
    sellingPrice: 65,
    description: '36-hour slow-cooked black lentils in churned white butter, finished with smoked cream.',
    chefNote: 'Banquet crowd-favorite with predictable bulk preparation.',
  },
  {
    id: 'd3',
    name: 'Shahi Murgh Dum Biryani',
    category: 'mains',
    categoryLabel: 'Signature Feast',
    costPrice: 55,
    sellingPrice: 140,
    description: 'Aged basmati rice layered with aromatic bone-in chicken, rose water, and edible gold leaf.',
    chefNote: 'Drives maximum guest satisfaction scores.',
  },
  {
    id: 'd4',
    name: 'Pistachio Rabri & Crispy Jalebi Caviar',
    category: 'desserts',
    categoryLabel: 'Artisanal Mithai',
    costPrice: 24,
    sellingPrice: 75,
    description: 'Live hot jalebi pearls served over chilled saffron rabri with crushed Iranian pistachios.',
    chefNote: 'Interactive live counter boosts per-plate perceived value.',
  },
];

export const MenuTastingFlight: React.FC = () => {
  const [selectedDishId, setSelectedDishId] = useState<string>('d1');

  const selectedDish = TASTING_DISHES.find((d) => d.id === selectedDishId) || TASTING_DISHES[0];
  const marginPercentage = Math.round(
    ((selectedDish.sellingPrice - selectedDish.costPrice) / selectedDish.sellingPrice) * 100
  );

  return (
    <div className="w-full max-w-5xl mx-auto rounded-3xl p-6 sm:p-10 glass-card border border-amber-500/25 shadow-2xl relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-body">
            <Utensils className="w-3.5 h-3.5" />
            <span>Curated Culinary Economics</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-1">
            Menu Tasting Flight & Margin Breakdown
          </h3>
        </div>
        <div className="text-xs font-body text-muted-foreground">
          Select any course to reveal exact ingredient cost vs banquet selling rate
        </div>
      </div>

      {/* Dishes Horizontal Tab Deck */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6">
        {TASTING_DISHES.map((dish) => {
          const isSelected = dish.id === selectedDishId;
          return (
            <button
              key={dish.id}
              type="button"
              onClick={() => setSelectedDishId(dish.id)}
              className={`p-4 text-left rounded-2xl border transition-all duration-300 relative ${
                isSelected
                  ? 'bg-amber-500/15 border-amber-500 shadow-md shadow-amber-500/10'
                  : 'bg-background/40 border-border/70 hover:border-amber-500/40 hover:bg-background/70'
              }`}
            >
              <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-600 dark:text-amber-400 block mb-1 font-body">
                {dish.categoryLabel}
              </span>
              <span className="font-display font-bold text-sm sm:text-base text-foreground line-clamp-2 block">
                {dish.name}
              </span>
              <div className="mt-3 flex items-baseline justify-between text-xs font-body">
                <span className="text-muted-foreground">Selling:</span>
                <span className="font-bold text-foreground">₹{dish.sellingPrice}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Dish Showcase Card with Motion */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedDish.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mt-8 p-6 sm:p-8 rounded-2xl bg-amber-500/5 border border-amber-500/20 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
        >
          {/* Left Column: Dish Description & Kinetic Visual */}
          <div className="md:col-span-7 flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="shrink-0 w-28 h-28 p-2 rounded-2xl bg-amber-100/60 border border-amber-300/80 flex items-center justify-center shadow-inner">
              {selectedDish.category === 'desserts' ? (
                <MithaiPlatterIllustration className="w-20 h-20" />
              ) : (
                <GourmetCloche className="w-24 h-24" isAutoLifting={true} />
              )}
            </div>

            <div className="space-y-3 flex-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold font-body border border-amber-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{selectedDish.categoryLabel}</span>
              </div>
              <h4 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                {selectedDish.name}
              </h4>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                {selectedDish.description}
              </p>
              <div className="text-xs text-amber-600/90 dark:text-amber-400/90 font-medium font-body flex items-center justify-center sm:justify-start gap-1.5">
                <Award className="w-3.5 h-3.5" />
                <span>Chef Insights: {selectedDish.chefNote}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Financial Barometer */}
          <div className="md:col-span-5 p-5 rounded-2xl bg-card/80 border border-border/80 space-y-4">
            <div className="flex items-center justify-between text-xs font-body">
              <span className="text-muted-foreground">Kitchen Ingredient Cost</span>
              <span className="font-bold text-foreground">₹{selectedDish.costPrice} / plate</span>
            </div>

            <div className="flex items-center justify-between text-xs font-body">
              <span className="text-muted-foreground">Banquet Menu Selling Rate</span>
              <span className="font-bold text-amber-600 dark:text-amber-400">
                ₹{selectedDish.sellingPrice} / plate
              </span>
            </div>

            {/* Profit Margin Progress Bar */}
            <div className="space-y-1.5 pt-2 border-t border-border/60">
              <div className="flex items-center justify-between text-xs font-body">
                <span className="font-medium text-foreground">Gross Dish Margin</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {marginPercentage}%
                </span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${marginPercentage}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="h-full bg-emerald-500 rounded-full"
                />
              </div>
            </div>

            <div className="text-[11px] text-muted-foreground font-body">
              *Calculated automatically in the Budget & Bites item master database.
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

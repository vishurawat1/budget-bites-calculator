import React from 'react';
import { Sparkles, Sun, Moon, Palette } from 'lucide-react';

export interface BanquetMood {
  id: string;
  name: string;
  tagline: string;
  accent: string;
  glow: string;
  bgGradient: string;
}

export const BANQUET_MOODS: BanquetMood[] = [
  {
    id: 'royal-amber',
    name: 'Royal Amber',
    tagline: 'Warm 24K Candlelit Ambiance',
    accent: '#d4af37',
    glow: 'rgba(212, 175, 55, 0.25)',
    bgGradient: 'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
  },
  {
    id: 'midnight-sapphire',
    name: 'Midnight Sapphire',
    tagline: 'Black-Tie Gala & Cool Crystal',
    accent: '#60a5fa',
    glow: 'rgba(96, 165, 250, 0.25)',
    bgGradient: 'radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
  },
  {
    id: 'rose-radiance',
    name: 'Rose Radiance',
    tagline: 'Sangeet Blush & Champagne Silk',
    accent: '#f472b6',
    glow: 'rgba(244, 114, 182, 0.25)',
    bgGradient: 'radial-gradient(circle at 50% 0%, rgba(244, 114, 182, 0.15) 0%, transparent 70%)',
  },
  {
    id: 'emerald-estate',
    name: 'Emerald Estate',
    tagline: 'Lawn Garden & Royal Heritage',
    accent: '#34d399',
    glow: 'rgba(52, 211, 153, 0.25)',
    bgGradient: 'radial-gradient(circle at 50% 0%, rgba(52, 211, 153, 0.15) 0%, transparent 70%)',
  },
];

interface BanquetMoodControllerProps {
  currentMoodId: string;
  onChangeMood: (mood: BanquetMood) => void;
}

export const BanquetMoodController: React.FC<BanquetMoodControllerProps> = ({
  currentMoodId,
  onChangeMood,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-card/70 border border-border/80 backdrop-blur-xl shadow-lg">
      <div className="flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground font-body">
        <Palette className="w-3.5 h-3.5 text-amber-500" />
        <span className="hidden sm:inline">Ballroom Lighting Mood:</span>
      </div>

      {BANQUET_MOODS.map((mood) => {
        const isSelected = mood.id === currentMoodId;
        return (
          <button
            key={mood.id}
            type="button"
            onClick={() => onChangeMood(mood)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-body transition-all duration-300 ${
              isSelected
                ? 'bg-background text-foreground font-semibold shadow-sm border'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
            style={{
              borderColor: isSelected ? mood.accent : 'transparent',
            }}
          >
            <span
              className="w-2.5 h-2.5 rounded-full transition-transform"
              style={{
                backgroundColor: mood.accent,
                boxShadow: isSelected ? `0 0 10px ${mood.accent}` : 'none',
                transform: isSelected ? 'scale(1.2)' : 'scale(1)',
              }}
            />
            <span>{mood.name}</span>
          </button>
        );
      })}
    </div>
  );
};

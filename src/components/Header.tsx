import { Heart, Save, Loader2, Settings, Home, LayoutDashboard } from 'lucide-react';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import DataManagement from './DataManagement';
import { BudgetState, FoodItem } from '@/types/wedding';
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";

interface HeaderProps {
  state?: BudgetState;
  customFoodItems?: FoodItem[];
  itemNameOverrides?: Record<string, string>;
  onImport?: (data: { state: BudgetState; customFoodItems: FoodItem[]; itemNameOverrides: Record<string, string> }) => void;
  onSave?: () => void;
  isSaving?: boolean;
}

const Header = ({
  state,
  customFoodItems,
  itemNameOverrides,
  onImport,
  onSave,
  isSaving,
}: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-500/20 bg-background/85 backdrop-blur-xl transition-all">
      <div className="container flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link to="/" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/30 shadow-soft hover:border-amber-500/60 transition-all">
            <Heart className="h-5 w-5 text-amber-500" />
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Link to="/" className="font-display text-xl sm:text-2xl font-bold text-foreground tracking-tight truncate hover:text-amber-500 transition-colors">
                KS Farms
              </Link>
              <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/20 hidden sm:inline-block">
                Banquet OS
              </span>
            </div>
            <p className="text-xs text-muted-foreground font-body truncate">
              Expenditure & Plate Cost Engine
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex text-xs font-body gap-1.5 text-muted-foreground hover:text-foreground">
            <Link to="/">
              <Home className="h-3.5 w-3.5" />
              <span>Landing</span>
            </Link>
          </Button>

          <SignedIn>
            <Button variant="ghost" size="sm" asChild className="text-xs font-body gap-1.5 text-muted-foreground hover:text-foreground">
              <Link to="/dashboard">
                <LayoutDashboard className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Budgets</span>
              </Link>
            </Button>
          </SignedIn>

          {state && customFoodItems && itemNameOverrides && onImport && (
            <DataManagement
              state={state}
              customFoodItems={customFoodItems}
              itemNameOverrides={itemNameOverrides}
              onImport={onImport}
            />
          )}

          {onSave && (
            <SignedIn>
              <Button
                onClick={onSave}
                disabled={isSaving}
                size="sm"
                className="gap-1.5 gradient-primary text-primary-foreground text-xs font-semibold shadow-gold-glow hover:opacity-95"
              >
                {isSaving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">Save to DB</span>
              </Button>
            </SignedIn>
          )}

          <SignedIn>
            <Button variant="ghost" size="icon" asChild className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <Link to="/admin">
                <Settings className="h-4 w-4" />
              </Link>
            </Button>
            <UserButton />
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <Button variant="outline" size="sm" className="border-amber-500/30 text-xs font-body">Sign In</Button>
            </SignInButton>
          </SignedOut>
        </div>
      </div>
    </header>
  );
};

export default Header;

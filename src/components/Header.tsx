import { Heart, Save, Loader2, Settings } from 'lucide-react';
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
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full gradient-primary shadow-soft">
            <Heart className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-xl sm:text-3xl font-bold text-foreground tracking-tight truncate">
              KS Farms
            </h1>
            <p className="text-sm sm:text-lg text-muted-foreground font-body font-medium truncate">
              Expenditure calculator
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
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
                variant="outline"
                size="sm"
                className="gap-2"
              >
                {isSaving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                <span className="hidden sm:inline">Save to DB</span>
              </Button>
            </SignedIn>
          )}
          <SignedIn>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/admin">
                <Settings className="h-4 w-4" />
              </Link>
            </Button>
            <UserButton />
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <Button variant="outline" size="sm">Sign In</Button>
            </SignInButton>
          </SignedOut>
          <span className="hidden lg:inline-block text-sm text-muted-foreground ml-2">
            Plan your perfect celebration
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;

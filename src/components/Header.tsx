import { Heart } from 'lucide-react';
import DataManagement from './DataManagement';
import { BudgetState, FoodItem } from '@/types/wedding';

interface HeaderProps {
  state?: BudgetState;
  customFoodItems?: FoodItem[];
  itemNameOverrides?: Record<string, string>;
  onImport?: (data: { state: BudgetState; customFoodItems: FoodItem[]; itemNameOverrides: Record<string, string> }) => void;
}

const Header = ({
  state,
  customFoodItems,
  itemNameOverrides,
  onImport,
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
          <span className="hidden lg:inline-block text-sm text-muted-foreground ml-2">
            Plan your perfect celebration
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;

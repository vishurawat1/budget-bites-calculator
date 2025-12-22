import { useState } from 'react';
import { ChevronDown, ChevronUp, Users, Utensils } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Meal, FoodItem, MealType } from '@/types/wedding';
import FoodItemSelector from './FoodItemSelector';
import { cn } from '@/lib/utils';

interface MealCardProps {
  meal: Meal;
  dayId: string;
  customItems: FoodItem[];
  itemNameOverrides: Record<string, string>;
  isOverspending?: boolean;
  onUpdateGuestCount: (count: number) => void;
  onToggleItem: (item: FoodItem) => void;
  onUpdateItemPrice: (itemId: string, price: number) => void;
  onUpdateItemName: (itemId: string, name: string) => void;
  onAddCustomItem: (item: Omit<FoodItem, 'id' | 'isCustom'>) => FoodItem;
  onDeleteCustomItem: (itemId: string) => void;
  onHideDefaultItem: (itemId: string) => void;
  hiddenDefaultItemIds: string[];
}

const mealLabels: Record<MealType, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  snacks: 'Snacks',
  dinner: 'Dinner',
  sweets: 'Sweets & Desserts',
};

const mealIcons: Record<MealType, string> = {
  breakfast: '🌅',
  lunch: '☀️',
  snacks: '🫖',
  dinner: '🌙',
  sweets: '🍬',
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

const MealCard = ({
  meal,
  dayId,
  customItems,
  itemNameOverrides,
  isOverspending,
  onUpdateGuestCount,
  onToggleItem,
  onUpdateItemPrice,
  onUpdateItemName,
  onAddCustomItem,
  onDeleteCustomItem,
  onHideDefaultItem,
  hiddenDefaultItemIds,
}: MealCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const totalPerPlate = meal.selectedItems.reduce((sum, item) => sum + item.costPerPlate, 0);
  const totalCost = totalPerPlate * meal.guestCount;

  return (
    <Card className={cn(
      "transition-all duration-300",
      isOverspending && "border-warning bg-warning/5",
      isExpanded && "shadow-card"
    )}>
      <CardHeader
        className="cursor-pointer select-none"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{mealIcons[meal.type]}</span>
            <div>
              <CardTitle className="text-lg">{mealLabels[meal.type]}</CardTitle>
              <p className="text-sm text-muted-foreground font-body">
                {meal.selectedItems.length} items • {meal.guestCount} guests
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className={cn(
                "text-lg font-display font-bold",
                isOverspending && "text-warning"
              )}>
                {formatCurrency(totalCost)}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatCurrency(totalPerPlate)}/plate
              </p>
            </div>
            <Button variant="ghost" size="icon" className="shrink-0">
              {isExpanded ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="pt-0 animate-fade-in">
          {/* Guest Count */}
          <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg mb-4">
            <Users className="h-5 w-5 text-primary" />
            <label className="text-sm font-medium font-body">Number of Guests</label>
            <Input
              type="number"
              value={meal.guestCount}
              onChange={(e) => onUpdateGuestCount(Number(e.target.value))}
              className="w-24 ml-auto"
              min={1}
            />
          </div>

          {/* Food Items */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <Utensils className="h-4 w-4 text-muted-foreground" />
              <h4 className="text-sm font-medium font-body">Select Food Items</h4>
            </div>
            <FoodItemSelector
              mealType={meal.type}
              selectedItems={meal.selectedItems}
              customItems={customItems}
              itemNameOverrides={itemNameOverrides}
              onToggleItem={onToggleItem}
              onUpdatePrice={onUpdateItemPrice}
              onUpdateName={onUpdateItemName}
              onAddCustomItem={onAddCustomItem}
              onDeleteCustomItem={onDeleteCustomItem}
              onHideDefaultItem={onHideDefaultItem}
              hiddenDefaultItemIds={hiddenDefaultItemIds}
            />
          </div>

          {/* Selected Items Summary */}
          {meal.selectedItems.length > 0 && (
            <div className="p-4 bg-secondary/30 rounded-lg">
              <h4 className="text-sm font-medium mb-2 font-body">Selected Items</h4>
              <div className="space-y-1">
                {meal.selectedItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{itemNameOverrides[item.id] || item.name}</span>
                    <span className="font-medium">{formatCurrency(item.costPerPlate)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm font-bold pt-2 border-t border-border mt-2">
                  <span>Total per plate</span>
                  <span>{formatCurrency(totalPerPlate)}</span>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
};

export default MealCard;

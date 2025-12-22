import { useState } from 'react';
import { Trash2, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { WeddingDay, FoodItem, MealCost } from '@/types/wedding';
import MealCard from './MealCard';
import { cn } from '@/lib/utils';

interface DayCardProps {
  day: WeddingDay;
  dayIndex: number;
  mealCosts: MealCost[];
  totalCost: number;
  customItems: FoodItem[];
  itemNameOverrides: Record<string, string>;
  overspendingMealIds: string[];
  onRemove: () => void;
  onUpdateName: (name: string) => void;
  onUpdateGuestCount: (mealId: string, count: number) => void;
  onToggleItem: (mealId: string, item: FoodItem) => void;
  onUpdateItemPrice: (mealId: string, itemId: string, price: number) => void;
  onUpdateItemName: (itemId: string, name: string) => void;
  onAddCustomItem: (item: Omit<FoodItem, 'id' | 'isCustom'>) => FoodItem;
  onDeleteCustomItem: (itemId: string) => void;
  onHideDefaultItem: (itemId: string) => void;
  hiddenDefaultItemIds: string[];
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

const DayCard = ({
  day,
  dayIndex,
  mealCosts,
  totalCost,
  customItems,
  itemNameOverrides,
  overspendingMealIds,
  onRemove,
  onUpdateName,
  onUpdateGuestCount,
  onToggleItem,
  onUpdateItemPrice,
  onUpdateItemName,
  onAddCustomItem,
  onDeleteCustomItem,
  onHideDefaultItem,
  hiddenDefaultItemIds,
}: DayCardProps) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isEditingName, setIsEditingName] = useState(false);

  return (
    <Card className="animate-slide-up overflow-hidden">
      <CardHeader className="bg-gradient-rose border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary text-primary-foreground font-display font-bold">
              {dayIndex + 1}
            </div>
            <div>
              {isEditingName ? (
                <Input
                  value={day.name}
                  onChange={(e) => onUpdateName(e.target.value)}
                  onBlur={() => setIsEditingName(false)}
                  onKeyDown={(e) => e.key === 'Enter' && setIsEditingName(false)}
                  className="h-8 text-lg font-display font-semibold"
                  autoFocus
                />
              ) : (
                <CardTitle
                  className="cursor-pointer hover:text-primary transition-colors"
                  onClick={() => setIsEditingName(true)}
                >
                  {day.name}
                </CardTitle>
              )}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                <span className="font-body">
                  {day.meals.filter(m => m.selectedItems.length > 0).length} meals planned
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xl font-display font-bold">{formatCurrency(totalCost)}</p>
              <p className="text-xs text-muted-foreground">Day total</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={onRemove}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="p-4 space-y-4 animate-fade-in">
          {day.meals.map((meal) => (
            <MealCard
              key={meal.id}
              meal={meal}
              dayId={day.id}
              customItems={customItems}
              itemNameOverrides={itemNameOverrides}
              isOverspending={overspendingMealIds.includes(meal.id)}
              onUpdateGuestCount={(count) => onUpdateGuestCount(meal.id, count)}
              onToggleItem={(item) => onToggleItem(meal.id, item)}
              onUpdateItemPrice={(itemId, price) => onUpdateItemPrice(meal.id, itemId, price)}
              onUpdateItemName={onUpdateItemName}
              onAddCustomItem={onAddCustomItem}
              onDeleteCustomItem={onDeleteCustomItem}
              onHideDefaultItem={onHideDefaultItem}
              hiddenDefaultItemIds={hiddenDefaultItemIds}
            />
          ))}
        </CardContent>
      )}
    </Card>
  );
};

export default DayCard;

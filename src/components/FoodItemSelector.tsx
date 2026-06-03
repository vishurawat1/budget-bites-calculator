import { useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FoodItem, SelectedFoodItem, MealType, FoodCategory } from '@/types/wedding';
import { getMealFoodItems } from '@/data/defaultFoodItems';
import { cn } from '@/lib/utils';

interface FoodItemSelectorProps {
  mealType: MealType;
  selectedItems: SelectedFoodItem[];
  customItems: FoodItem[];
  itemNameOverrides: Record<string, string>;
  onToggleItem: (item: FoodItem) => void;
  onUpdatePrice: (itemId: string, price: number) => void;
  onUpdateName: (itemId: string, name: string) => void;
  onHideDefaultItem: (itemId: string) => void;
  hiddenDefaultItemIds: string[];
  masterItems?: FoodItem[];
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

const categoryLabels: Record<FoodCategory, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  snack: 'Snacks',
  dinner: 'Dinner',
  sweet: 'Sweets',
  starter: 'Starters',
};

const FoodItemSelector = ({
  mealType,
  selectedItems,
  customItems,
  itemNameOverrides,
  onToggleItem,
  onUpdatePrice,
  onUpdateName,
  onHideDefaultItem,
  hiddenDefaultItemIds,
  masterItems,
}: FoodItemSelectorProps) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingNameId, setEditingNameId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editName, setEditName] = useState<string>('');

  // Use masterItems if available, otherwise fallback to default list
  const baseItems = getMealFoodItems(mealType, masterItems && masterItems.length > 0 ? masterItems : undefined);

  const defaultItems = baseItems.filter(item => !hiddenDefaultItemIds.includes(item.id));

  // Determine relevant categories based on meal type for grouping and headings
  const relevantCategories: FoodCategory[] = mealType === 'sweets'
    ? ['sweet']
    : mealType === 'snacks'
      ? ['snack', 'sweet']
      : mealType === 'dinner'
        ? ['starter', 'dinner', 'sweet']
        : [mealType as FoodCategory, 'sweet'];

  // Combine default/master items with legacy local custom items (if any)
  const allItems = [...defaultItems, ...customItems.filter(item =>
    relevantCategories.includes(item.category)
  )];

  const isSelected = (itemId: string) => selectedItems.some(i => i.id === itemId);
  const getSelectedItem = (itemId: string) => selectedItems.find(i => i.id === itemId);

  const handlePriceEdit = (item: FoodItem) => {
    const selected = getSelectedItem(item.id);
    setEditPrice(selected?.costPerPlate || item.costPerPlate);
    setEditingId(item.id);
  };

  const handlePriceSave = (itemId: string, costPrice: number = 0) => {
    if (editPrice < 0) {
      toast.error('Price cannot be negative');
      return;
    }
    if (editPrice < costPrice) {
      toast.error(`Selling price (₹${editPrice}) cannot be less than cost price (₹${costPrice})`);
      return;
    }
    onUpdatePrice(itemId, editPrice);
    setEditingId(null);
  };

  const handleNameEdit = (item: FoodItem) => {
    setEditName(itemNameOverrides[item.id] || item.name);
    setEditingNameId(item.id);
  };

  const handleNameSave = (itemId: string) => {
    onUpdateName(itemId, editName);
    setEditingNameId(null);
  };

  const getDisplayName = (item: FoodItem) => {
    return itemNameOverrides[item.id] || item.name;
  };

  // Group items by category
  const groupedItems = allItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<FoodCategory, FoodItem[]>);

  return (
    <div className="space-y-8">
      {relevantCategories.map((category) => {
        const items = groupedItems[category] || [];

        return (
          <div key={category}>
            <h4 className="text-sm font-medium text-muted-foreground mb-2 font-body">
              {categoryLabels[category]}
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {items.map((item) => {
                const selected = isSelected(item.id);
                const selectedItem = getSelectedItem(item.id);
                const displayPrice = selectedItem?.costPerPlate || item.costPerPlate;

                return (
                  <div
                    key={item.id}
                    className={cn(
                      "relative h-24 rounded-lg border transition-all duration-200 cursor-pointer group",
                      selected
                        ? "border-primary bg-primary/5 shadow-soft"
                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                    )}
                    onClick={() => !editingId && !editingNameId && onToggleItem(item)}
                  >
                    {/* Top Left: Item Name */}
                    <div
                      className="absolute top-2 left-2 right-8 z-10"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNameEdit(item);
                      }}
                    >
                      {editingNameId === item.id ? (
                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          <Input
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="h-6 text-xs p-1 w-full"
                            autoFocus
                            onBlur={() => handleNameSave(item.id)}
                            onKeyDown={(e) => e.key === 'Enter' && handleNameSave(item.id)}
                          />
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 flex-wrap">
                          <p className="font-medium text-sm font-body leading-tight text-left hover:text-primary transition-colors truncate">
                            {getDisplayName(item)}
                          </p>
                          {item.isCustom && (
                            <span className="text-[10px] text-primary font-medium bg-primary/10 px-1 rounded">
                              Custom
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Top Right: Selection Indicator */}
                    <div className={cn(
                      "absolute top-2 right-2 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all z-10",
                      selected
                        ? "bg-primary border-primary"
                        : "border-muted-foreground/30 group-hover:border-primary/50"
                    )}>
                      {selected && <Check className="w-3 h-3 text-primary-foreground" />}
                    </div>

                    {/* Bottom Left: Price Tag */}
                    <div
                      className="absolute bottom-2 left-2 z-10"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePriceEdit(item);
                      }}
                    >
                      {editingId === item.id ? (
                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          <span className="text-xs text-muted-foreground">₹</span>
                          <Input
                            type="number"
                            value={editPrice}
                            onChange={(e) => setEditPrice(Number(e.target.value))}
                            className="h-6 w-16 text-xs p-1"
                            autoFocus
                            onBlur={() => handlePriceSave(item.id, item.costPrice)}
                            onKeyDown={(e) => e.key === 'Enter' && handlePriceSave(item.id, item.costPrice)}
                            min="0"
                          />
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground hover:text-primary transition-colors font-medium bg-background/50 px-1.5 py-0.5 rounded-md backdrop-blur-[2px] border border-transparent hover:border-border">
                          {formatCurrency(displayPrice)}
                        </span>
                      )}
                    </div>

                    {/* Bottom Right: Hide Option */}
                    <div className="absolute bottom-2 right-2 z-10">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onHideDefaultItem(item.id);
                        }}
                        className="p-1.5 hover:bg-destructive/10 rounded-md transition-colors text-muted-foreground hover:text-destructive"
                        title="Hide Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FoodItemSelector;

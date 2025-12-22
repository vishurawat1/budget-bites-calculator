import { useState } from 'react';
import { Users, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SweetsState, FoodItem } from '@/types/wedding';
import FoodItemSelector from './FoodItemSelector';
import { cn } from '@/lib/utils';

interface SweetsSectionProps {
    sweets: SweetsState;
    customItems: FoodItem[];
    itemNameOverrides: Record<string, string>;
    sweetsCost: number;
    onUpdateGuestCount: (count: number) => void;
    onToggleItem: (item: FoodItem) => void;
    onUpdateItemPrice: (itemId: string, price: number) => void;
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

const SweetsSection = ({
    sweets,
    customItems,
    itemNameOverrides,
    sweetsCost,
    onUpdateGuestCount,
    onToggleItem,
    onUpdateItemPrice,
    onUpdateItemName,
    onAddCustomItem,
    onDeleteCustomItem,
    onHideDefaultItem,
    hiddenDefaultItemIds,
}: SweetsSectionProps) => {
    const [isExpanded, setIsExpanded] = useState(true);

    const totalPerPlate = sweets.selectedItems.reduce((sum, item) => sum + item.costPerPlate, 0);

    return (
        <Card className="animate-slide-up overflow-hidden border-primary/20">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xl">
                            🍬
                        </div>
                        <div>
                            <CardTitle className="text-lg">Sweets & Desserts</CardTitle>
                            <p className="text-sm text-muted-foreground font-body">
                                {sweets.selectedItems.length} items • {sweets.guestCount} guests
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <p className="text-xl font-display font-bold">{formatCurrency(sweetsCost)}</p>
                            <p className="text-xs text-muted-foreground">Total cost</p>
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
                    </div>
                </div>
            </CardHeader>

            {isExpanded && (
                <CardContent className="p-4 space-y-4 animate-fade-in">
                    {/* Guest Count */}
                    <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                        <Users className="h-5 w-5 text-primary" />
                        <label className="text-sm font-medium font-body">Number of Guests</label>
                        <Input
                            type="number"
                            value={sweets.guestCount}
                            onChange={(e) => onUpdateGuestCount(Number(e.target.value))}
                            className="w-24 ml-auto"
                            min={1}
                        />
                    </div>

                    {/* Food Items */}
                    <div>
                        <FoodItemSelector
                            mealType="sweets"
                            selectedItems={sweets.selectedItems}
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
                    {sweets.selectedItems.length > 0 && (
                        <div className="p-4 bg-secondary/30 rounded-lg">
                            <h4 className="text-sm font-medium mb-2 font-body">Selected Sweets</h4>
                            <div className="space-y-1">
                                {sweets.selectedItems.map((item) => (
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

export default SweetsSection;

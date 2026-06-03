import { useState } from 'react';
import { toast } from 'sonner';
import { Users, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SweetsState, FoodItem } from '@/types/wedding';
import FoodItemSelector from './FoodItemSelector';
import { cn } from '@/lib/utils';

interface SweetsSectionProps {
    sweets: SweetsState;
    sweetsCost: number;
    onAddKgSweet: (name: string, costPerKg: number, weightKg: number, costPricePerKg?: number) => void;
    onRemoveKgSweet: (id: string) => void;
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
    sweetsCost,
    onAddKgSweet,
    onRemoveKgSweet,
}: SweetsSectionProps) => {
    const [isExpanded, setIsExpanded] = useState(true);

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
                                {sweets.kgSweets.length} items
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
                    {/* Sweets by Kg Section */}
                    <div className="pt-4">
                        <h4 className="text-sm font-medium mb-3 font-body">Sweets by Kg</h4>

                        {/* Add New Kg Sweet */}
                        <div className="grid grid-cols-12 gap-2 mb-4">
                            <div className="col-span-4">
                                <Input
                                    placeholder="Item Name"
                                    id="new-kg-name"
                                />
                            </div>
                            <div className="col-span-2">
                                <Input
                                    type="number"
                                    placeholder="Rate"
                                    id="new-kg-rate"
                                    title="Selling Rate per Kg"
                                />
                            </div>
                            <div className="col-span-2">
                                <Input
                                    type="number"
                                    placeholder="Cost"
                                    id="new-kg-cost-rate"
                                    title="Cost Rate per Kg"
                                />
                            </div>
                            <div className="col-span-2">
                                <Input
                                    type="number"
                                    placeholder="Kg"
                                    id="new-kg-weight"
                                />
                            </div>
                            <div className="col-span-2">
                                <Button
                                    className="w-full"
                                    onClick={() => {
                                        const nameInput = document.getElementById('new-kg-name') as HTMLInputElement;
                                        const rateInput = document.getElementById('new-kg-rate') as HTMLInputElement;
                                        const costRateInput = document.getElementById('new-kg-cost-rate') as HTMLInputElement;
                                        const weightInput = document.getElementById('new-kg-weight') as HTMLInputElement;

                                        const name = nameInput.value;
                                        const rate = Number(rateInput.value);
                                        const costRate = Number(costRateInput.value);
                                        const weight = Number(weightInput.value);

                                        if (name && rateInput.value && weightInput.value) {
                                            if (rate < 0 || costRate < 0 || weight < 0) {
                                                toast.error('Values cannot be negative');
                                                return;
                                            }
                                            if (costRate > rate) {
                                                toast.error('Cost Price cannot be greater than Selling Price');
                                                return;
                                            }
                                            onAddKgSweet(name, rate, weight, costRate);
                                            nameInput.value = '';
                                            rateInput.value = '';
                                            costRateInput.value = '';
                                            weightInput.value = '';
                                        }
                                    }}
                                >
                                    Add
                                </Button>
                            </div>
                        </div>

                        {/* List of Kg Sweets */}
                        {sweets.kgSweets && sweets.kgSweets.length > 0 && (
                            <div className="space-y-2">
                                {sweets.kgSweets.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg text-sm">
                                        <div className="flex-1 font-medium">{item.name}</div>
                                        <div className="flex items-center gap-4 text-muted-foreground">
                                            <div className="text-right">
                                                <span>{item.weightKg} kg × {formatCurrency(item.costPerKg)}</span>
                                                <div className="text-[10px] italic">Cost: {formatCurrency(item.costPricePerKg || 0)}/kg</div>
                                            </div>
                                            <div className="text-right w-24">
                                                <span className="font-bold text-foreground">
                                                    {formatCurrency(item.weightKg * item.costPerKg)}
                                                </span>
                                                <div className="text-[10px] italic">Total Cost: {formatCurrency(item.weightKg * (item.costPricePerKg || 0))}</div>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-6 w-6 text-destructive hover:text-destructive"
                                                onClick={() => onRemoveKgSweet(item.id)}
                                            >
                                                <span className="sr-only">Delete</span>
                                                ×
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                                <div className="flex justify-between text-sm font-bold pt-2 px-3">
                                    <span>Total (By Kg)</span>
                                    <span>
                                        {formatCurrency(sweets.kgSweets.reduce((sum, item) => sum + (item.costPerKg * item.weightKg), 0))}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                </CardContent>
            )}
        </Card>
    );
};

export default SweetsSection;

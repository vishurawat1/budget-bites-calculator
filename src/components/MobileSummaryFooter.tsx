import { IndianRupee, AlertTriangle, CheckCircle } from 'lucide-react';
import { CostBreakdown } from '@/types/wedding';
import { cn } from '@/lib/utils';

interface MobileSummaryFooterProps {
    breakdown: CostBreakdown;
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(amount);
};

const MobileSummaryFooter = ({ breakdown }: MobileSummaryFooterProps) => {
    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-lg border-t p-4 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-xs text-muted-foreground font-body">Grand Total</p>
                    <div className="flex items-center gap-2">
                        <span className={cn(
                            "text-xl font-display font-bold",
                            breakdown.isOverBudget ? "text-destructive" : "text-foreground"
                        )}>
                            {formatCurrency(breakdown.grandTotal)}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {breakdown.isOverBudget ? (
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-destructive/10 rounded-full">
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                            <span className="text-xs font-medium text-destructive">
                                Over Budget
                            </span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-success/10 rounded-full">
                            <CheckCircle className="h-4 w-4 text-success" />
                            <span className="text-xs font-medium text-success">
                                On Track
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MobileSummaryFooter;

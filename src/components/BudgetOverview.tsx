import { AlertTriangle, CheckCircle, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { CostBreakdown } from '@/types/wedding';
import { cn } from '@/lib/utils';

interface BudgetOverviewProps {
  breakdown: CostBreakdown;
  budgetLimit: number;
  onBudgetChange: (value: number) => void;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

const BudgetOverview = ({ breakdown, budgetLimit, onBudgetChange }: BudgetOverviewProps) => {
  const progressPercentage = Math.min((breakdown.grandTotal / budgetLimit) * 100, 100);

  return (
    <div className="md:sticky top-16 z-40 -mx-4 px-4 py-4 bg-background/80 backdrop-blur-md border-b">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* Grand Total */}
          <Card className={cn(
            "col-span-2 md:col-span-1",
            breakdown.isOverBudget && "border-destructive/50 bg-destructive/5"
          )}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-body">Grand Total</p>
                  <p className={cn(
                    "text-2xl font-display font-bold",
                    breakdown.isOverBudget ? "text-destructive" : "text-foreground"
                  )}>
                    {formatCurrency(breakdown.grandTotal)}
                  </p>
                  <p className="text-[10px] text-muted-foreground italic">Cost: {formatCurrency(breakdown.grandTotalCostPrice)}</p>
                </div>
                {breakdown.isOverBudget ? (
                  <AlertTriangle className="h-8 w-8 text-destructive animate-pulse-soft" />
                ) : (
                  <TrendingUp className="h-8 w-8 text-success" />
                )}
              </div>
            </CardContent>
          </Card>

          {/* Budget Limit */}
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground font-body mb-1">Budget Limit</p>
              <div className="relative">
                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                <input
                  type="number"
                  value={budgetLimit}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val >= 0) onBudgetChange(val);
                  }}
                  className="w-full pl-4 text-xl font-display font-bold bg-transparent border-none focus:outline-none focus:ring-0"
                />
              </div>
            </CardContent>
          </Card>

          {/* Remaining */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-body">Remaining</p>
                  <p className={cn(
                    "text-xl font-display font-bold",
                    breakdown.budgetRemaining < 0 ? "text-destructive" : "text-success"
                  )}>
                    {formatCurrency(Math.abs(breakdown.budgetRemaining))}
                    {breakdown.budgetRemaining < 0 && " over"}
                  </p>
                </div>
                {breakdown.budgetRemaining >= 0 ? (
                  <CheckCircle className="h-6 w-6 text-success" />
                ) : (
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                )}
              </div>
            </CardContent>
          </Card>

          {/* Total Guests */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-body">Total Plates</p>
                  <p className="text-xl font-display font-bold">{breakdown.totalPlates.toLocaleString()}</p>
                </div>
                <Users className="h-6 w-6 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full transition-all duration-500 rounded-full",
                breakdown.isOverBudget
                  ? "bg-destructive"
                  : progressPercentage > 80
                    ? "bg-warning"
                    : "gradient-primary"
              )}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-1 text-right">
            {progressPercentage.toFixed(1)}% of budget used
          </p>
        </div>
      </div>
    </div>
  );
};

export default BudgetOverview;

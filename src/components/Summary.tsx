import { FileText, Calendar, Utensils, Users, IndianRupee, CheckCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CostBreakdown, MealType } from '@/types/wedding';
import { cn } from '@/lib/utils';

interface SummaryProps {
  breakdown: CostBreakdown;
  budgetLimit: number;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

const mealLabels: Record<MealType, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  snacks: 'Snacks',
  dinner: 'Dinner',
  sweets: 'Sweets',
};

const Summary = ({ breakdown, budgetLimit }: SummaryProps) => {
  return (
    <Card className="border-2">
      <CardHeader className="gradient-primary text-primary-foreground rounded-t-lg">
        <CardTitle className="text-xl flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Final Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Day-wise Breakdown */}
        <div>
          <h3 className="text-lg font-display font-semibold flex items-center gap-2 mb-4">
            <Calendar className="h-5 w-5 text-primary" />
            Day-wise Breakdown
          </h3>
          <div className="space-y-4">
            {breakdown.days.map((day) => (
              <div key={day.dayId} className="p-4 bg-muted/30 rounded-lg">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-medium font-display">{day.dayName}</h4>
                  <div className="text-right">
                    <div className="font-bold text-lg">{formatCurrency(day.totalCost)}</div>
                    <div className="text-xs text-muted-foreground italic">Cost: {formatCurrency(day.totalCostPrice)}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {day.meals.map((meal) => (
                    <div
                      key={meal.mealId}
                      className={cn(
                        "p-2 rounded-md text-center",
                        meal.totalCost > 0 ? "bg-card shadow-soft" : "bg-muted/50"
                      )}
                    >
                      <p className="text-xs text-muted-foreground">{mealLabels[meal.mealType]}</p>
                      <p className="font-medium text-sm">{formatCurrency(meal.totalCost)}</p>
                      {meal.totalCost > 0 && (
                        <p className="text-[10px] text-muted-foreground italic">Cost: {formatCurrency(meal.totalCostPrice)}</p>
                      )}
                      {meal.guestCount > 0 && meal.totalCost > 0 && (
                        <p className="text-xs text-muted-foreground">{meal.guestCount} guests</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cost Summary */}
        <div className="space-y-3 pt-4 border-t">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground flex items-center gap-2">
              <Utensils className="h-4 w-4" />
              Food Subtotal
            </span>
            <span className="font-medium">{formatCurrency(breakdown.subtotal)}</span>
          </div>

          {breakdown.extraCharges.gas > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Gas Charges</span>
              <span className="font-medium">{formatCurrency(breakdown.extraCharges.gas)}</span>
            </div>
          )}

          {breakdown.extraCharges.staff > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Staff Charges</span>
              <span className="font-medium">{formatCurrency(breakdown.extraCharges.staff)}</span>
            </div>
          )}

          {breakdown.extraCharges.wastage > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Wastage Buffer</span>
              <span className="font-medium">{formatCurrency(breakdown.extraCharges.wastage)}</span>
            </div>
          )}

          {breakdown.venueExpensesTotal > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Venue & Other Expenses</span>
              <span className="font-medium">{formatCurrency(breakdown.venueExpensesTotal)}</span>
            </div>
          )}

          <div className="flex justify-between text-sm pt-2">
            <span className="text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Plates Served
            </span>
            <span className="font-medium">{breakdown.totalPlates.toLocaleString()}</span>
          </div>
        </div>

        {/* Grand Total */}
        <div className={cn(
          "p-4 rounded-lg",
          breakdown.isOverBudget ? "bg-destructive/10" : "bg-success/10"
        )}>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <IndianRupee className="h-5 w-5" />
              <span className="font-display font-semibold text-lg">Grand Total</span>
            </div>
            <div className="text-right">
              <span className={cn(
                "font-display font-bold text-2xl block",
                breakdown.isOverBudget ? "text-destructive" : "text-success"
              )}>
                {formatCurrency(breakdown.grandTotal)}
              </span>
              <span className="text-xs text-muted-foreground italic">
                Total Cost: {formatCurrency(breakdown.grandTotalCostPrice)}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center mt-2 pt-2 border-t border-current/10">
            <span className="text-sm text-muted-foreground">Budget: {formatCurrency(budgetLimit)}</span>
            <div className="flex items-center gap-2">
              {breakdown.isOverBudget ? (
                <>
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <span className="text-sm font-medium text-destructive">
                    Over by {formatCurrency(Math.abs(breakdown.budgetRemaining))}
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span className="text-sm font-medium text-success">
                    Under budget by {formatCurrency(breakdown.budgetRemaining)}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Summary;

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import BudgetOverview from '@/components/BudgetOverview';
import DayCard from '@/components/DayCard';
import ExtraCharges from '@/components/ExtraCharges';
import VenueExpenses from '@/components/VenueExpenses';
import Summary from '@/components/Summary';
import SweetsSection from '@/components/SweetsSection';
import MobileSummaryFooter from '@/components/MobileSummaryFooter';
import { useBudgetCalculator } from '@/hooks/useBudgetCalculator';

const Index = () => {
  const {
    state,
    customFoodItems,
    itemNameOverrides,
    costBreakdown,
    addDay,
    removeDay,
    updateDayName,
    updateGuestCount,
    toggleFoodItem,
    updateItemPrice,
    updateItemName,
    addCustomFoodItem,
    updateBudgetLimit,
    updateExtraCharges,
    addVenueExpense,
    updateVenueExpense,
    removeVenueExpense,
    getOverspendingMeals,
    deleteCustomFoodItem,
    hideDefaultItem,
    hiddenDefaultItemIds,
    addCustomExtraCharge,
    removeCustomExtraCharge,
    updateSweetsGuestCount,
    toggleSweetItem,
    updateSweetItemPrice,
  } = useBudgetCalculator();

  const overspendingMeals = getOverspendingMeals();
  const overspendingMealIds = overspendingMeals.map(m => m.meal.mealId);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <BudgetOverview
        breakdown={costBreakdown}
        budgetLimit={state.budgetLimit}
        onBudgetChange={updateBudgetLimit}
      />

      <main className="container py-6 space-y-6">
        {/* Budget Warning */}
        {costBreakdown.isOverBudget && (
          <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg animate-fade-in">
            <p className="text-sm font-medium text-destructive flex items-center gap-2">
              ⚠️ Budget exceeded! Top spending meals:
            </p>
            <ul className="mt-2 space-y-1">
              {overspendingMeals.map((m) => (
                <li key={m.meal.mealId} className="text-sm text-muted-foreground">
                  • {m.dayName} - {m.meal.mealType.charAt(0).toUpperCase() + m.meal.mealType.slice(1)}:
                  ₹{m.meal.totalCost.toLocaleString()}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Days */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-semibold">Wedding Days</h2>
            <Button onClick={addDay} variant="accent" className="gap-2">
              <Plus className="h-4 w-4" />
              Add Day
            </Button>
          </div>

          <div className="space-y-6">
            {state.days.map((day, index) => {
              const dayCost = costBreakdown.days.find(d => d.dayId === day.id);
              return (
                <DayCard
                  key={day.id}
                  day={day}
                  dayIndex={index}
                  mealCosts={dayCost?.meals || []}
                  totalCost={dayCost?.totalCost || 0}
                  customItems={customFoodItems}
                  itemNameOverrides={itemNameOverrides}
                  overspendingMealIds={overspendingMealIds}
                  onRemove={() => removeDay(day.id)}
                  onUpdateName={(name) => updateDayName(day.id, name)}
                  onUpdateGuestCount={(mealId, count) => updateGuestCount(day.id, mealId, count)}
                  onToggleItem={(mealId, item) => toggleFoodItem(day.id, mealId, item)}
                  onUpdateItemPrice={(mealId, itemId, price) => updateItemPrice(day.id, mealId, itemId, price)}
                  onUpdateItemName={updateItemName}
                  onAddCustomItem={addCustomFoodItem}
                  onDeleteCustomItem={deleteCustomFoodItem}
                  onHideDefaultItem={hideDefaultItem}
                  hiddenDefaultItemIds={hiddenDefaultItemIds}
                />
              );
            })}
          </div>
        </section>

        {/* Sweets Section */}
        <section>
          <SweetsSection
            sweets={state.sweets}
            customItems={customFoodItems}
            itemNameOverrides={itemNameOverrides}
            sweetsCost={costBreakdown.sweetsCost}
            onUpdateGuestCount={updateSweetsGuestCount}
            onToggleItem={toggleSweetItem}
            onUpdateItemPrice={updateSweetItemPrice}
            onUpdateItemName={updateItemName}
            onAddCustomItem={addCustomFoodItem}
            onDeleteCustomItem={deleteCustomFoodItem}
            onHideDefaultItem={hideDefaultItem}
            hiddenDefaultItemIds={hiddenDefaultItemIds}
          />
        </section>

        {/* Extra Charges */}
        <section>
          <ExtraCharges
            charges={state.extraCharges}
            onUpdate={updateExtraCharges}
            onAddCustomCharge={addCustomExtraCharge}
            onRemoveCustomCharge={removeCustomExtraCharge}
          />
        </section>

        {/* Venue & Other Expenses */}
        <section>
          <VenueExpenses
            expenses={state.venueExpenses}
            total={costBreakdown.venueExpensesTotal}
            onAdd={addVenueExpense}
            onUpdate={updateVenueExpense}
            onRemove={removeVenueExpense}
          />
        </section>

        {/* Summary */}
        <section>
          <Summary
            breakdown={costBreakdown}
            budgetLimit={state.budgetLimit}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t bg-card/50 pb-24 md:pb-8">
        <div className="container text-center">
          <p className="text-sm text-muted-foreground font-body">
            Made with ❤️ for your special day
          </p>
        </div>
      </footer>

      <MobileSummaryFooter breakdown={costBreakdown} />
    </div>
  );
};

export default Index;

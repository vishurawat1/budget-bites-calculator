import { Plus, Calendar, ArrowLeft } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Header from '@/components/Header';
import BudgetOverview from '@/components/BudgetOverview';
import DayCard from '@/components/DayCard';
import ExtraCharges from '@/components/ExtraCharges';
import VenueExpenses from '@/components/VenueExpenses';
import Summary from '@/components/Summary';
import SweetsSection from '@/components/SweetsSection';
import MobileSummaryFooter from '@/components/MobileSummaryFooter';
import DataManagement from '@/components/DataManagement';
import { useBudgetCalculator } from '@/hooks/useBudgetCalculator';

const Index = () => {
  const { id } = useParams<{ id: string }>();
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
    updateBudgetLimit,
    updateExtraCharges,
    addVenueExpense,
    updateVenueExpense,
    removeVenueExpense,
    getOverspendingMeals,
    hideDefaultItem,
    hiddenDefaultItemIds,
    addCustomExtraCharge,
    removeCustomExtraCharge,
    updateSweetsGuestCount,
    toggleSweetItem,
    updateSweetItemPrice,
    addKgSweet,
    removeKgSweet,
    updateEventDetails,
    importAllData,
    saveToBackend,
    isSaving,
    masterItems,
  } = useBudgetCalculator(id);

  const overspendingMeals = getOverspendingMeals();
  const overspendingMealIds = overspendingMeals.map(m => m.meal.mealId);

  return (
    <div className="min-h-screen bg-background">
      <Header
        state={state}
        customFoodItems={customFoodItems}
        itemNameOverrides={itemNameOverrides}
        onImport={importAllData}
        onSave={saveToBackend}
        isSaving={isSaving}
      />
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

        {/* Name and Date Section */}
        <section>
          <div className="flex justify-between items-center mb-4 bg-card p-4 rounded-xl shadow-sm border border-border">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/'}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Button>
            </div>
          </div>
          <Card className="border-primary/20">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xl">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">Event Details</CardTitle>
                  <p className="text-sm text-muted-foreground font-body">
                    Name and Date of the event
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="eventName">Event Name</Label>
                  <Input
                    id="eventName"
                    placeholder="e.g. Wedding of..."
                    value={state.eventName}
                    onChange={(e) => updateEventDetails({ eventName: e.target.value })}
                    className="font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="eventDate">Event Date</Label>
                  <Input
                    id="eventDate"
                    type="date"
                    value={state.eventDate}
                    onChange={(e) => updateEventDetails({ eventDate: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Sweets Section */}
        <section>
          <SweetsSection
            sweets={state.sweets}
            sweetsCost={costBreakdown.sweetsCost}
            onAddKgSweet={addKgSweet}
            onRemoveKgSweet={removeKgSweet}
          />
        </section>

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
                  onHideDefaultItem={hideDefaultItem}
                  hiddenDefaultItemIds={hiddenDefaultItemIds}
                  masterItems={masterItems}
                />
              );
            })}
          </div>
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

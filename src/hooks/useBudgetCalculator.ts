import { useState, useCallback, useMemo } from 'react';
import { BudgetState, WeddingDay, Meal, FoodItem, SelectedFoodItem, ExtraCharges, CostBreakdown, MealType } from '@/types/wedding';

const generateId = () => Math.random().toString(36).substring(2, 9);

const createDefaultMeal = (type: MealType): Meal => ({
  id: generateId(),
  type,
  guestCount: 100,
  selectedItems: [],
});

const createDefaultDay = (dayNumber: number): WeddingDay => ({
  id: generateId(),
  name: `Day ${dayNumber}`,
  meals: [
    createDefaultMeal('breakfast'),
    createDefaultMeal('lunch'),
    createDefaultMeal('snacks'),
    createDefaultMeal('dinner'),
  ],
});

const initialState: BudgetState = {
  days: [createDefaultDay(1)],
  budgetLimit: 350000,
  extraCharges: {
    gas: 0,
    staff: 0,
    wastageType: 'percentage',
    wastageValue: 5,
  },
};

export const useBudgetCalculator = () => {
  const [state, setState] = useState<BudgetState>(initialState);
  const [customFoodItems, setCustomFoodItems] = useState<FoodItem[]>([]);

  // Day operations
  const addDay = useCallback(() => {
    setState(prev => ({
      ...prev,
      days: [...prev.days, createDefaultDay(prev.days.length + 1)],
    }));
  }, []);

  const removeDay = useCallback((dayId: string) => {
    setState(prev => ({
      ...prev,
      days: prev.days.filter(day => day.id !== dayId),
    }));
  }, []);

  const updateDayName = useCallback((dayId: string, name: string) => {
    setState(prev => ({
      ...prev,
      days: prev.days.map(day =>
        day.id === dayId ? { ...day, name } : day
      ),
    }));
  }, []);

  // Meal operations
  const updateGuestCount = useCallback((dayId: string, mealId: string, count: number) => {
    setState(prev => ({
      ...prev,
      days: prev.days.map(day =>
        day.id === dayId
          ? {
              ...day,
              meals: day.meals.map(meal =>
                meal.id === mealId ? { ...meal, guestCount: count } : meal
              ),
            }
          : day
      ),
    }));
  }, []);

  const toggleFoodItem = useCallback((dayId: string, mealId: string, item: FoodItem) => {
    setState(prev => ({
      ...prev,
      days: prev.days.map(day =>
        day.id === dayId
          ? {
              ...day,
              meals: day.meals.map(meal => {
                if (meal.id !== mealId) return meal;
                
                const existingIndex = meal.selectedItems.findIndex(i => i.id === item.id);
                if (existingIndex >= 0) {
                  return {
                    ...meal,
                    selectedItems: meal.selectedItems.filter(i => i.id !== item.id),
                  };
                } else {
                  return {
                    ...meal,
                    selectedItems: [...meal.selectedItems, { ...item, quantity: 1 }],
                  };
                }
              }),
            }
          : day
      ),
    }));
  }, []);

  const updateItemPrice = useCallback((dayId: string, mealId: string, itemId: string, price: number) => {
    setState(prev => ({
      ...prev,
      days: prev.days.map(day =>
        day.id === dayId
          ? {
              ...day,
              meals: day.meals.map(meal =>
                meal.id === mealId
                  ? {
                      ...meal,
                      selectedItems: meal.selectedItems.map(item =>
                        item.id === itemId ? { ...item, costPerPlate: price } : item
                      ),
                    }
                  : meal
              ),
            }
          : day
      ),
    }));
  }, []);

  // Custom food items
  const addCustomFoodItem = useCallback((item: Omit<FoodItem, 'id' | 'isCustom'>) => {
    const newItem: FoodItem = {
      ...item,
      id: `custom-${generateId()}`,
      isCustom: true,
    };
    setCustomFoodItems(prev => [...prev, newItem]);
    return newItem;
  }, []);

  // Budget and extra charges
  const updateBudgetLimit = useCallback((limit: number) => {
    setState(prev => ({ ...prev, budgetLimit: limit }));
  }, []);

  const updateExtraCharges = useCallback((charges: Partial<ExtraCharges>) => {
    setState(prev => ({
      ...prev,
      extraCharges: { ...prev.extraCharges, ...charges },
    }));
  }, []);

  // Cost calculations
  const costBreakdown = useMemo((): CostBreakdown => {
    const dayCosts = state.days.map(day => {
      const mealCosts = day.meals.map(meal => {
        const itemsCost = meal.selectedItems.reduce((sum, item) => sum + item.costPerPlate, 0);
        const totalCost = itemsCost * meal.guestCount;
        
        return {
          mealId: meal.id,
          mealType: meal.type,
          itemsCost,
          guestCount: meal.guestCount,
          totalCost,
        };
      });

      const totalCost = mealCosts.reduce((sum, m) => sum + m.totalCost, 0);
      const totalPlates = mealCosts.reduce((sum, m) => sum + m.guestCount, 0);

      return {
        dayId: day.id,
        dayName: day.name,
        meals: mealCosts,
        totalCost,
        totalPlates,
      };
    });

    const subtotal = dayCosts.reduce((sum, d) => sum + d.totalCost, 0);
    const totalPlates = dayCosts.reduce((sum, d) => sum + d.totalPlates, 0);

    const { gas, staff, wastageType, wastageValue } = state.extraCharges;
    const wastage = wastageType === 'percentage'
      ? (subtotal * wastageValue) / 100
      : wastageValue;

    const extraTotal = gas + staff + wastage;
    const grandTotal = subtotal + extraTotal;

    return {
      days: dayCosts,
      subtotal,
      extraCharges: { gas, staff, wastage },
      grandTotal,
      totalPlates,
      isOverBudget: grandTotal > state.budgetLimit,
      budgetRemaining: state.budgetLimit - grandTotal,
    };
  }, [state]);

  // Get meals causing overspending
  const getOverspendingMeals = useCallback(() => {
    if (!costBreakdown.isOverBudget) return [];
    
    // Sort meals by cost and return the top spenders
    const allMeals: { dayId: string; dayName: string; meal: typeof costBreakdown.days[0]['meals'][0] }[] = [];
    
    costBreakdown.days.forEach(day => {
      day.meals.forEach(meal => {
        allMeals.push({ dayId: day.dayId, dayName: day.dayName, meal });
      });
    });

    return allMeals
      .filter(m => m.meal.totalCost > 0)
      .sort((a, b) => b.meal.totalCost - a.meal.totalCost)
      .slice(0, 3);
  }, [costBreakdown]);

  return {
    state,
    customFoodItems,
    costBreakdown,
    addDay,
    removeDay,
    updateDayName,
    updateGuestCount,
    toggleFoodItem,
    updateItemPrice,
    addCustomFoodItem,
    updateBudgetLimit,
    updateExtraCharges,
    getOverspendingMeals,
  };
};

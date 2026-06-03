import { useState, useCallback, useMemo, useEffect } from 'react';
import { BudgetState, WeddingDay, Meal, FoodItem, SelectedFoodItem, ExtraCharges, CostBreakdown, MealType, VenueExpense, CustomExtraCharge, KgSweetItem } from '@/types/wedding';
import * as api from '@/services/api';
import { toast } from 'sonner';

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

const STORAGE_KEY_CUSTOM_ITEMS = 'wedding-budget-custom-items';
const STORAGE_KEY_ITEM_NAMES = 'wedding-budget-item-names';
const STORAGE_KEY_HIDDEN_ITEMS = 'wedding-budget-hidden-items';

const loadCustomItems = (): FoodItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_CUSTOM_ITEMS);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const loadItemNames = (): Record<string, string> => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_ITEM_NAMES);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

const loadHiddenItems = (): string[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_HIDDEN_ITEMS);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const initialState: BudgetState = {
  days: [createDefaultDay(1)],
  budgetLimit: 350000,
  extraCharges: {
    gas: 0,
    staff: 0,
    wastageType: 'percentage',
    wastageValue: 5,
    customCharges: [],
  },
  venueExpenses: [],
  eventName: '',
  eventDate: '',
  sweets: {
    guestCount: 100,
    selectedItems: [],
    kgSweets: [],
  },
  hiddenDefaultItemIds: [],
};

import { useAuth } from '@clerk/clerk-react';

export const useBudgetCalculator = (budgetId?: string) => {
  const { getToken, userId } = useAuth();
  const [state, setState] = useState<BudgetState>(() => ({
    ...initialState,
    hiddenDefaultItemIds: loadHiddenItems(),
  }));
  const [customFoodItems, setCustomFoodItems] = useState<FoodItem[]>(loadCustomItems);
  const [itemNameOverrides, setItemNameOverrides] = useState<Record<string, string>>(loadItemNames);
  const [masterItems, setMasterItems] = useState<FoodItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Load from backend on mount or when budgetId changes
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const masterData = await api.getMasterItems();
        if (masterData && masterData.length > 0) {
          setMasterItems(masterData);
        }

        if (budgetId && userId) {
          const token = await getToken();
          if (!token) throw new Error("No auth token");
          const budgetData = await api.getBudget(budgetId, token);
          if (budgetData) {
            // Only overwrite if the state is not completely empty (i.e., not a newly created budget)
            if (budgetData.state && Object.keys(budgetData.state).length > 0) {
                setState(budgetData.state);
            }
            if (budgetData.customFoodItems && budgetData.customFoodItems.length > 0) {
                setCustomFoodItems(budgetData.customFoodItems);
            }
            if (budgetData.itemNameOverrides && Object.keys(budgetData.itemNameOverrides).length > 0) {
                setItemNameOverrides(budgetData.itemNameOverrides);
            }
            toast.success('Budget loaded from MongoDB');
          }
        } else if (!budgetId) {
            // Reset to defaults if no ID provided
            setState({
              ...initialState,
              hiddenDefaultItemIds: loadHiddenItems(),
            });
            setCustomFoodItems(loadCustomItems());
            setItemNameOverrides(loadItemNames());
        }
      } catch (error) {
        console.error('Error fetching budget:', error);
        toast.error('Failed to load budget from MongoDB. Using local storage.');
      } finally {
        setIsLoading(false);
      }
    };

    if (userId || !budgetId) {
       fetchData();
    }
  }, [budgetId, userId, getToken]);

  const saveToBackend = useCallback(async () => {
    if (!userId) {
      toast.error('Please log in to save your budget.');
      return;
    }
    if (!budgetId) {
      toast.error('Cannot save: No budget selected.');
      return;
    }

    try {
      setIsSaving(true);
      const token = await getToken();
      if (!token) throw new Error("No auth token");
      await api.updateBudget(budgetId, token, {
        state,
        customFoodItems,
        itemNameOverrides,
      });
      toast.success('Budget saved to MongoDB');
    } catch (error) {
      console.error('Error saving budget:', error);
      toast.error('Failed to save budget to MongoDB');
    } finally {
      setIsSaving(false);
    }
  }, [state, customFoodItems, itemNameOverrides, userId, budgetId, getToken]);

  // Persist custom items to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CUSTOM_ITEMS, JSON.stringify(customFoodItems));
  }, [customFoodItems]);

  // Persist item name overrides to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ITEM_NAMES, JSON.stringify(itemNameOverrides));
  }, [itemNameOverrides]);

  // Persist hidden items to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_HIDDEN_ITEMS, JSON.stringify(state.hiddenDefaultItemIds));
  }, [state.hiddenDefaultItemIds]);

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

  const deleteCustomFoodItem = useCallback((itemId: string) => {
    setCustomFoodItems(prev => prev.filter(item => item.id !== itemId));

    // Remove from selected items in all meals AND sweets
    setState(prev => ({
      ...prev,
      days: prev.days.map(day => ({
        ...day,
        meals: day.meals.map(meal => ({
          ...meal,
          selectedItems: meal.selectedItems.filter(item => item.id !== itemId)
        }))
      })),
      sweets: {
        ...prev.sweets,
        selectedItems: prev.sweets.selectedItems.filter(item => item.id !== itemId)
      }
    }));
  }, []);

  const hideDefaultItem = useCallback((itemId: string) => {
    setState(prev => ({
      ...prev,
      hiddenDefaultItemIds: [...prev.hiddenDefaultItemIds, itemId],
      // Remove from selected items in all meals AND sweets
      days: prev.days.map(day => ({
        ...day,
        meals: day.meals.map(meal => ({
          ...meal,
          selectedItems: meal.selectedItems.filter(item => item.id !== itemId)
        }))
      })),
      sweets: {
        ...prev.sweets,
        selectedItems: prev.sweets.selectedItems.filter(item => item.id !== itemId)
      }
    }));
  }, []);

  // Rename item (stores name override)
  const updateItemName = useCallback((itemId: string, newName: string) => {
    setItemNameOverrides(prev => ({
      ...prev,
      [itemId]: newName,
    }));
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

  const addCustomExtraCharge = useCallback((name: string, amount: number) => {
    const newCharge: CustomExtraCharge = {
      id: generateId(),
      name,
      amount,
    };
    setState(prev => ({
      ...prev,
      extraCharges: {
        ...prev.extraCharges,
        customCharges: [...prev.extraCharges.customCharges, newCharge],
      },
    }));
  }, []);

  const removeCustomExtraCharge = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      extraCharges: {
        ...prev.extraCharges,
        customCharges: prev.extraCharges.customCharges.filter(c => c.id !== id),
      },
    }));
  }, []);

  // Sweets operations
  const updateSweetsGuestCount = useCallback((count: number) => {
    setState(prev => ({
      ...prev,
      sweets: { ...prev.sweets, guestCount: count },
    }));
  }, []);

  const toggleSweetItem = useCallback((item: FoodItem) => {
    setState(prev => {
      const existingIndex = prev.sweets.selectedItems.findIndex(i => i.id === item.id);
      let newSelectedItems;

      if (existingIndex >= 0) {
        newSelectedItems = prev.sweets.selectedItems.filter(i => i.id !== item.id);
      } else {
        newSelectedItems = [...prev.sweets.selectedItems, { ...item, quantity: 1 }];
      }

      return {
        ...prev,
        sweets: { ...prev.sweets, selectedItems: newSelectedItems },
      };
    });
  }, []);

  const updateSweetItemPrice = useCallback((itemId: string, price: number) => {
    setState(prev => ({
      ...prev,
      sweets: {
        ...prev.sweets,
        selectedItems: prev.sweets.selectedItems.map(item =>
          item.id === itemId ? { ...item, costPerPlate: price } : item
        ),
      },
    }));
  }, []);

  // Kg Sweets operations
  const addKgSweet = useCallback((name: string, costPerKg: number, weightKg: number, costPricePerKg: number = 0) => {
    const newItem: KgSweetItem = {
      id: generateId(),
      name,
      costPerKg,
      costPricePerKg,
      weightKg,
    };
    setState(prev => ({
      ...prev,
      sweets: {
        ...prev.sweets,
        kgSweets: [...prev.sweets.kgSweets, newItem],
      },
    }));
  }, []);

  const removeKgSweet = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      sweets: {
        ...prev.sweets,
        kgSweets: prev.sweets.kgSweets.filter(item => item.id !== id),
      },
    }));
  }, []);

  const updateKgSweet = useCallback((id: string, updates: Partial<KgSweetItem>) => {
    setState(prev => ({
      ...prev,
      sweets: {
        ...prev.sweets,
        kgSweets: prev.sweets.kgSweets.map(item =>
          item.id === id ? { ...item, ...updates } : item
        ),
      },
    }));
  }, []);

  // Venue expenses operations
  const addVenueExpense = useCallback((name: string, amount: number) => {
    const newExpense: VenueExpense = {
      id: generateId(),
      name,
      amount,
    };
    setState(prev => ({
      ...prev,
      venueExpenses: [...prev.venueExpenses, newExpense],
    }));
  }, []);

  const updateVenueExpense = useCallback((id: string, updates: Partial<Omit<VenueExpense, 'id'>>) => {
    setState(prev => ({
      ...prev,
      venueExpenses: prev.venueExpenses.map(exp =>
        exp.id === id ? { ...exp, ...updates } : exp
      ),
    }));
  }, []);

  const removeVenueExpense = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      venueExpenses: prev.venueExpenses.filter(exp => exp.id !== id),
    }));
  }, []);

  // Event details
  const updateEventDetails = useCallback((updates: Partial<Pick<BudgetState, 'eventName' | 'eventDate'>>) => {
    setState(prev => ({
      ...prev,
      ...updates,
    }));
  }, []);

  // Cost calculations
  const costBreakdown = useMemo((): CostBreakdown => {
    const dayCosts = state.days.map(day => {
      const mealCosts = day.meals.map(meal => {
        const itemsCost = meal.selectedItems.reduce((sum, item) => sum + item.costPerPlate, 0);
        const itemsCostPrice = meal.selectedItems.reduce((sum, item) => sum + (item.costPrice || 0), 0);
        const totalCost = itemsCost * meal.guestCount;
        const totalCostPrice = itemsCostPrice * meal.guestCount;

        return {
          mealId: meal.id,
          mealType: meal.type,
          itemsCost,
          itemsCostPrice,
          guestCount: meal.guestCount,
          totalCost,
          totalCostPrice,
        };
      });

      const totalCost = mealCosts.reduce((sum, m) => sum + m.totalCost, 0);
      const totalCostPrice = mealCosts.reduce((sum, m) => sum + m.totalCostPrice, 0);
      const totalPlates = mealCosts.reduce((sum, m) => sum + m.guestCount, 0);

      return {
        dayId: day.id,
        dayName: day.name,
        meals: mealCosts,
        totalCost,
        totalCostPrice,
        totalPlates,
      };
    });

    const subtotal = dayCosts.reduce((sum, d) => sum + d.totalCost, 0);
    const totalPlates = dayCosts.reduce((sum, d) => sum + d.totalPlates, 0);

    const { gas, staff, wastageType, wastageValue, customCharges } = state.extraCharges;
    const wastage = wastageType === 'percentage'
      ? (subtotal * wastageValue) / 100
      : wastageValue;
    const customExtraTotal = customCharges.reduce((sum, c) => sum + c.amount, 0);

    const extraTotal = gas + staff + wastage + customExtraTotal;
    const venueExpensesTotal = state.venueExpenses.reduce((sum, exp) => sum + exp.amount, 0);

    // Sweets calculation
    // Per-plate sweets have been removed from UI, so we only calculate kgSweets
    const kgSweetsCost = state.sweets.kgSweets.reduce((sum, item) => sum + (item.costPerKg * item.weightKg), 0);
    const kgSweetsCostPrice = state.sweets.kgSweets.reduce((sum, item) => sum + ((item.costPricePerKg || 0) * item.weightKg), 0);

    const sweetsCost = kgSweetsCost;
    const sweetsCostPrice = kgSweetsCostPrice;

    const grandTotal = subtotal + extraTotal + venueExpensesTotal + sweetsCost;

    // grandTotalCostPrice should include subtotal cost price + extra charges + venue expenses + sweets cost price
    // Note: Extra charges and venue expenses are assumed to be "cost" as well as "selling" 
    // unless specified otherwise. We'll add them to both for now.
    const totalCostPriceSubtotal = dayCosts.reduce((sum, d) => sum + d.totalCostPrice, 0);
    const grandTotalCostPrice = totalCostPriceSubtotal + extraTotal + venueExpensesTotal + sweetsCostPrice;

    return {
      days: dayCosts,
      subtotal,
      extraCharges: { gas, staff, wastage, custom: customExtraTotal },
      venueExpensesTotal,
      sweetsCost,
      grandTotal,
      grandTotalCostPrice,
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

  const importAllData = useCallback((data: { state: BudgetState; customFoodItems: FoodItem[]; itemNameOverrides: Record<string, string> }) => {
    if (data.state) setState(data.state);
    if (data.customFoodItems) setCustomFoodItems(data.customFoodItems);
    if (data.itemNameOverrides) setItemNameOverrides(data.itemNameOverrides);
  }, []);

  return {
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
    hiddenDefaultItemIds: state.hiddenDefaultItemIds,
    addCustomExtraCharge,
    removeCustomExtraCharge,
    updateSweetsGuestCount,
    toggleSweetItem,
    updateSweetItemPrice,
    addKgSweet,
    removeKgSweet,
    updateKgSweet,
    updateEventDetails,
    importAllData,
    saveToBackend,
    isLoading,
    isSaving,
    masterItems,
  };
};

export type MealType = 'breakfast' | 'lunch' | 'snacks' | 'dinner' | 'sweets';

export type FoodCategory = 'breakfast' | 'lunch' | 'snack' | 'dinner' | 'sweet' | 'starter';

export interface FoodItem {
  id: string;
  name: string;
  costPerPlate: number;
  category: FoodCategory;
  isCustom?: boolean;
}

export interface SelectedFoodItem extends FoodItem {
  quantity: number;
}

export interface Meal {
  id: string;
  type: MealType;
  guestCount: number;
  selectedItems: SelectedFoodItem[];
}

export interface WeddingDay {
  id: string;
  name: string;
  date?: string;
  meals: Meal[];
}

export interface CustomExtraCharge {
  id: string;
  name: string;
  amount: number;
}

export interface ExtraCharges {
  gas: number;
  staff: number;
  wastageType: 'percentage' | 'fixed';
  wastageValue: number;
  customCharges: CustomExtraCharge[];
}

export interface VenueExpense {
  id: string;
  name: string;
  amount: number;
}

export interface KgSweetItem {
  id: string;
  name: string;
  costPerKg: number;
  weightKg: number;
}

export interface SweetsState {
  guestCount: number;
  selectedItems: SelectedFoodItem[];
  kgSweets: KgSweetItem[];
}

export interface BudgetState {
  days: WeddingDay[];
  budgetLimit: number;
  extraCharges: ExtraCharges;
  venueExpenses: VenueExpense[];
  eventName: string;
  eventDate: string;
  sweets: SweetsState;
  hiddenDefaultItemIds: string[];
}

export interface MealCost {
  mealId: string;
  mealType: MealType;
  itemsCost: number;
  guestCount: number;
  totalCost: number;
}

export interface DayCost {
  dayId: string;
  dayName: string;
  meals: MealCost[];
  totalCost: number;
  totalPlates: number;
}

export interface CostBreakdown {
  days: DayCost[];
  subtotal: number;
  extraCharges: {
    gas: number;
    staff: number;
    wastage: number;
    custom: number;
  };
  venueExpensesTotal: number;
  sweetsCost: number;
  grandTotal: number;
  totalPlates: number;
  isOverBudget: boolean;
  budgetRemaining: number;
}

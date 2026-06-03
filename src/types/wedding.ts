export type MealType = 'breakfast' | 'lunch' | 'snacks' | 'dinner' | 'sweets';

export type FoodCategory = 'breakfast' | 'lunch' | 'snack' | 'dinner' | 'sweet' | 'starter';

export interface FoodItem {
  id: string;
  name: string;
  costPerPlate: number; // This will act as Selling Price
  costPrice: number;    // This will act as Cost Price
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
  costPricePerKg: number;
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
  itemsCostPrice: number;
  guestCount: number;
  totalCost: number;
  totalCostPrice: number;
}

export interface DayCost {
  dayId: string;
  dayName: string;
  meals: MealCost[];
  totalCost: number;
  totalCostPrice: number;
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
  grandTotalCostPrice: number;
  totalPlates: number;
  isOverBudget: boolean;
  budgetRemaining: number;
}

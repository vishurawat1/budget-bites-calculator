import { FoodItem } from '@/types/wedding';

export const defaultFoodItems: FoodItem[] = [
  // Breakfast Items
  { id: 'b1', name: 'Poha', costPerPlate: 30, category: 'breakfast' },
  { id: 'b2', name: 'Upma', costPerPlate: 30, category: 'breakfast' },
  { id: 'b3', name: 'Idli Sambar', costPerPlate: 40, category: 'breakfast' },
  { id: 'b4', name: 'Dosa', costPerPlate: 50, category: 'breakfast' },
  { id: 'b5', name: 'Puri Bhaji', costPerPlate: 45, category: 'breakfast' },
  { id: 'b6', name: 'Paratha with Curd', costPerPlate: 55, category: 'breakfast' },
  { id: 'b7', name: 'Chole Bhature', costPerPlate: 60, category: 'breakfast' },
  { id: 'b8', name: 'Aloo Paratha', costPerPlate: 50, category: 'breakfast' },

  // Lunch Items
  { id: 'l1', name: 'Dal Fry', costPerPlate: 40, category: 'lunch' },
  { id: 'l2', name: 'Paneer Butter Masala', costPerPlate: 80, category: 'lunch' },
  { id: 'l3', name: 'Mixed Veg Curry', costPerPlate: 50, category: 'lunch' },
  { id: 'l4', name: 'Jeera Rice', costPerPlate: 35, category: 'lunch' },
  { id: 'l5', name: 'Biryani (Veg)', costPerPlate: 90, category: 'lunch' },
  { id: 'l6', name: 'Biryani (Non-Veg)', costPerPlate: 120, category: 'lunch' },
  { id: 'l7', name: 'Butter Chicken', costPerPlate: 130, category: 'lunch' },
  { id: 'l8', name: 'Mutton Curry', costPerPlate: 150, category: 'lunch' },
  { id: 'l9', name: 'Fish Curry', costPerPlate: 110, category: 'lunch' },
  { id: 'l10', name: 'Roti/Naan', costPerPlate: 15, category: 'lunch' },
  { id: 'l11', name: 'Raita', costPerPlate: 25, category: 'lunch' },
  { id: 'l12', name: 'Salad', costPerPlate: 30, category: 'lunch' },

  // Snack Items
  { id: 's1', name: 'Samosa', costPerPlate: 25, category: 'snack' },
  { id: 's2', name: 'Kachori', costPerPlate: 30, category: 'snack' },
  { id: 's3', name: 'Pakoda', costPerPlate: 35, category: 'snack' },
  { id: 's4', name: 'Sandwich', costPerPlate: 40, category: 'snack' },
  { id: 's5', name: 'Dhokla', costPerPlate: 30, category: 'snack' },
  { id: 's6', name: 'Pav Bhaji', costPerPlate: 50, category: 'snack' },
  { id: 's7', name: 'Chaat', costPerPlate: 45, category: 'snack' },
  { id: 's8', name: 'Tea/Coffee', costPerPlate: 15, category: 'snack' },

  // Starter Items
  { id: 'st1', name: 'Paneer Tikka', costPerPlate: 120, category: 'starter' },
  { id: 'st2', name: 'Hara Bhara Kabab', costPerPlate: 100, category: 'starter' },
  { id: 'st3', name: 'Veg Manchurian', costPerPlate: 90, category: 'starter' },
  { id: 'st4', name: 'Spring Roll', costPerPlate: 80, category: 'starter' },
  { id: 'st5', name: 'Tomato Soup', costPerPlate: 60, category: 'starter' },
  { id: 'st6', name: 'Manchow Soup', costPerPlate: 70, category: 'starter' },
  { id: 'st7', name: 'Crispy Corn', costPerPlate: 85, category: 'starter' },
  { id: 'st8', name: 'Chilli Paneer', costPerPlate: 110, category: 'starter' },

  // Dinner Items
  { id: 'd1', name: 'Dal Makhani', costPerPlate: 60, category: 'dinner' },
  { id: 'd2', name: 'Shahi Paneer', costPerPlate: 90, category: 'dinner' },
  { id: 'd3', name: 'Malai Kofta', costPerPlate: 85, category: 'dinner' },
  { id: 'd4', name: 'Kadhai Paneer', costPerPlate: 75, category: 'dinner' },
  { id: 'd5', name: 'Chicken Tikka', costPerPlate: 100, category: 'dinner' },
  { id: 'd6', name: 'Tandoori Chicken', costPerPlate: 120, category: 'dinner' },
  { id: 'd7', name: 'Pulao', costPerPlate: 45, category: 'dinner' },
  { id: 'd8', name: 'Garlic Naan', costPerPlate: 20, category: 'dinner' },

  // Sweet Items
  { id: 'sw1', name: 'Gulab Jamun', costPerPlate: 30, category: 'sweet' },
  { id: 'sw2', name: 'Rasgulla', costPerPlate: 35, category: 'sweet' },
  { id: 'sw3', name: 'Kheer', costPerPlate: 40, category: 'sweet' },
  { id: 'sw4', name: 'Ice Cream', costPerPlate: 45, category: 'sweet' },
  { id: 'sw5', name: 'Jalebi', costPerPlate: 35, category: 'sweet' },
  { id: 'sw6', name: 'Rasmalai', costPerPlate: 50, category: 'sweet' },
  { id: 'sw7', name: 'Gajar Halwa', costPerPlate: 55, category: 'sweet' },
  { id: 'sw8', name: 'Kulfi', costPerPlate: 40, category: 'sweet' },
];

export const getMealFoodItems = (mealType: string): FoodItem[] => {
  const categoryMap: Record<string, string[]> = {
    breakfast: ['breakfast', 'sweet'],
    lunch: ['lunch', 'sweet'],
    snacks: ['snack', 'sweet'],
    dinner: ['starter', 'dinner', 'sweet'],
    sweets: ['sweet'],
  };

  const categories = categoryMap[mealType] || [];
  const items = defaultFoodItems.filter(item => categories.includes(item.category));

  // Sort items based on the order of categories in categoryMap
  return items.sort((a, b) => {
    const indexA = categories.indexOf(a.category);
    const indexB = categories.indexOf(b.category);
    return indexA - indexB;
  });
};

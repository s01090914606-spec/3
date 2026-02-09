export type View = 'ingredients' | 'recipes' | 'shopping' | 'profile';

export interface Ingredient {
  id: string;
  name: string;
  enName: string;
  icon: string; // Emoji
  category: 'vegetable' | 'meat' | 'seafood' | 'fungi' | 'other';
  selected: boolean;
  popular?: boolean;
}

export interface RecipeIngredient {
  name: string;
  amount: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  calories: number;
  time: number; // minutes
  steps: number;
  tags: string[];
  cuisine: string; // e.g., 'Sichuan', 'Cantonese'
  favorite: boolean;
  ingredientsList?: RecipeIngredient[];
  detailedSteps?: string[];
}

export interface ShoppingItem {
  id: string;
  name: string;
  details: string;
  category: 'fresh' | 'seasoning' | 'dry' | 'other';
  checked: boolean;
}

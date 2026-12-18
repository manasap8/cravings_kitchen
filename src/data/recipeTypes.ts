import type { CategorySlug, CuisineSlug } from './cuisines';

export type DishTemplate =
  | 'curry-bowl'
  | 'flatbread'
  | 'rice-bowl'
  | 'dosa-platter'
  | 'idli-vada'
  | 'pizza'
  | 'pasta-bowl'
  | 'layered-bake'
  | 'soup-bowl'
  | 'noodles-bowl'
  | 'dumpling-basket'
  | 'skewer-plate'
  | 'crispy-snacks'
  | 'sandwich'
  | 'pastry-bake'
  | 'syrup-sweets'
  | 'frozen-treat'
  | 'salad-plate';

export interface RecipeIngredient {
  name: string;
  quantity: string;
}

export interface RecipeStep {
  title: string;
  instruction: string;
  doodle: string;
}

export interface DishArtConfig {
  template: DishTemplate;
  primary: string;
  secondary: string;
  garnish: string;
  bgFrom: string;
  bgTo: string;
  emoji: string;
}

export interface Recipe {
  id: string;
  name: string;
  cuisine: CuisineSlug;
  category: CategorySlug;
  veg: boolean;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy 😊' | 'Medium 👨‍🍳' | 'Chef Level 🔥';
  tagline: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  tip: string;
  art: DishArtConfig;
}

import { NORTH_INDIAN_RECIPES } from './recipesNorthIndian';
import { SOUTH_INDIAN_RECIPES } from './recipesSouthIndian';
import { ITALIAN_RECIPES } from './recipesItalian';
import { CHINESE_RECIPES } from './recipesChinese';
import type { CategorySlug, CuisineSlug } from './cuisines';
import type { Recipe } from './recipeTypes';

export type { Recipe, RecipeIngredient, RecipeStep, DishArtConfig, DishTemplate } from './recipeTypes';

const ALL_RAW_RECIPES: Recipe[] = [
  ...NORTH_INDIAN_RECIPES,
  ...SOUTH_INDIAN_RECIPES,
  ...ITALIAN_RECIPES,
  ...CHINESE_RECIPES,
];

/**
 * Master catalog of all 100 recipes across 4 cuisines x 5 categories x 5 dishes.
 * Every recipe uses its own dedicated real dish photograph at /src/assets/images/dishes/<id>.jpg.
 */
export const RECIPES: Recipe[] = ALL_RAW_RECIPES.map((recipe) => ({
  ...recipe,
  image: `/src/assets/images/dishes/${recipe.id}.jpg`,
}));

export function getRecipeById(id: string): Recipe | undefined {
  return RECIPES.find((recipe) => recipe.id === id);
}

export function getRecipesByCuisine(cuisine: CuisineSlug): Recipe[] {
  return RECIPES.filter((recipe) => recipe.cuisine === cuisine);
}

export function getRecipesByCuisineAndCategory(
  cuisine: CuisineSlug,
  category: CategorySlug
): Recipe[] {
  return RECIPES.filter(
    (recipe) => recipe.cuisine === cuisine && recipe.category === category
  );
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function searchRecipes(query: string): Recipe[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const tokens = q.split(/\s+/).filter(Boolean);
  const wordRegexes = tokens.map((t) => new RegExp(`\\b${escapeRegExp(t)}\\b`, 'i'));

  // Step 1: Whole-word matches in recipe name (highest precision: "dosa" -> Masala Dosa, Rava Dosa; "ice" -> Fried Ice Cream)
  const exactWordNameMatches = RECIPES.filter((recipe) =>
    wordRegexes.every((rx) => rx.test(recipe.name))
  );
  if (exactWordNameMatches.length > 0) {
    return [...exactWordNameMatches].sort((a, b) => {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();
      if (aName === q && bName !== q) return -1;
      if (bName === q && aName !== q) return 1;
      const aStarts = aName.startsWith(q) ? 1 : 0;
      const bStarts = bName.startsWith(q) ? 1 : 0;
      if (aStarts !== bStarts) return bStarts - aStarts;
      return aName.localeCompare(bName);
    });
  }

  // Step 2: Substring matches in recipe name (partial typing like "momo", "tira", "gul")
  const partialNameMatches = RECIPES.filter((recipe) =>
    tokens.every((t) => recipe.name.toLowerCase().includes(t))
  );
  if (partialNameMatches.length > 0) {
    return [...partialNameMatches].sort((a, b) => {
      const aStarts = a.name.toLowerCase().startsWith(q) ? 1 : 0;
      const bStarts = b.name.toLowerCase().startsWith(q) ? 1 : 0;
      if (aStarts !== bStarts) return bStarts - aStarts;
      return a.name.localeCompare(b.name);
    });
  }

  // Step 3: Cuisine or Category matches ("north indian", "italian", "breakfast", "desserts")
  const taxonomyMatches = RECIPES.filter((recipe) => {
    const cuisineLabel = recipe.cuisine.replace('-', ' ').toLowerCase();
    const categoryLabel = recipe.category.toLowerCase();
    return cuisineLabel.includes(q) || categoryLabel.includes(q);
  });
  if (taxonomyMatches.length > 0) {
    return taxonomyMatches;
  }

  // Step 4: Fallback to tagline or ingredient matches (e.g. "pasta" -> Spaghetti Carbonara, Penne Arrabbiata, etc.)
  return RECIPES.filter(
    (recipe) =>
      recipe.tagline.toLowerCase().includes(q) ||
      recipe.ingredients.some((ing) => ing.name.toLowerCase().includes(q))
  );
}

export function getRelatedRecipes(recipe: Recipe, count = 3): Recipe[] {
  const sameCuisineOtherCategory = RECIPES.filter(
    (item) => item.id !== recipe.id && item.cuisine === recipe.cuisine && item.category !== recipe.category
  );
  const sameCategoryOtherCuisine = RECIPES.filter(
    (item) => item.id !== recipe.id && item.category === recipe.category && item.cuisine !== recipe.cuisine
  );
  const combined = [...sameCuisineOtherCategory.slice(0, 2), ...sameCategoryOtherCuisine.slice(0, 2)];
  return combined.slice(0, count);
}

export function getRandomRecipe(excludeId?: string): Recipe {
  const pool = excludeId ? RECIPES.filter((r) => r.id !== excludeId) : RECIPES;
  return pool[Math.floor(Math.random() * pool.length)];
}

import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { RecipeCard } from '../components/RecipeCard';
import { FoodDoodle } from '../components/FoodDoodles';
import { WavyDivider } from '../components/WavyDivider';
import {
  CATEGORIES,
  CUISINES,
  type CategorySlug,
  type CuisineSlug,
} from '../data/cuisines';
import { getRecipesByCuisineAndCategory } from '../data/recipes';

/**
 * Meal Category Page showing 5 recipe cards for the chosen Cuisine & Meal Category with Veg/Non-Veg filter.
 */
export const CategoryPage: React.FC = () => {
  const { cuisineSlug, categorySlug } = useParams<{
    cuisineSlug: string;
    categorySlug: string;
  }>();
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');

  const cuisine = cuisineSlug ? CUISINES[cuisineSlug as CuisineSlug] : undefined;
  const category = categorySlug ? CATEGORIES[categorySlug as CategorySlug] : undefined;

  const recipes = useMemo(() => {
    if (!cuisine || !category) return [];
    return getRecipesByCuisineAndCategory(cuisine.slug, category.slug);
  }, [cuisine, category]);

  const filteredRecipes = useMemo(() => {
    if (dietFilter === 'veg') return recipes.filter((r) => r.veg);
    if (dietFilter === 'non-veg') return recipes.filter((r) => !r.veg);
    return recipes;
  }, [recipes, dietFilter]);

  if (!cuisine || !category) {
    return (
      <div className="animate-page-enter">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Category Not Found' }]} />
        <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold text-slate-900">
            Hmm, that meal category doesn&rsquo;t exist!
          </h1>
          <Link
            to="/"
            className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#FF4D4D] text-white font-display font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: cuisine.name, to: `/cuisine/${cuisine.slug}` },
          { label: category.name },
        ]}
        backFallback={`/cuisine/${cuisine.slug}`}
      />

      {/* Category Banner */}
      <section
        className="relative overflow-hidden pt-10 pb-14"
        style={{ backgroundColor: cuisine.softBg }}
      >
        <div className="hidden md:block absolute top-6 left-10 opacity-85 animate-float pointer-events-none">
          <FoodDoodle kind={cuisine.doodles[0]} className="w-11 h-11" />
        </div>
        <div className="hidden md:block absolute top-8 right-12 opacity-85 animate-wiggle pointer-events-none">
          <FoodDoodle kind={cuisine.doodles[2]} className="w-11 h-11" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-script text-xl" style={{ color: cuisine.accentHex }}>
              {category.tagline}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900">
              {cuisine.name} {category.name} {category.emoji}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 tabular-nums">
              Showing {filteredRecipes.length} of {recipes.length} recipes
            </p>
          </div>

          {/* Interactive Veg / Non-Veg Segmented Filter */}
          <div
            role="group"
            aria-label="Filter recipes by diet"
            className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-white shadow-sm border border-slate-200/80 self-start md:self-auto"
          >
            {(['all', 'veg', 'non-veg'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setDietFilter(option)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  dietFilter === option
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {option === 'veg' && (
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0"
                    aria-hidden="true"
                  />
                )}
                {option === 'non-veg' && (
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {option === 'all' ? 'All Dishes' : option === 'veg' ? 'Veg Only' : 'Non-Veg'}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <WavyDivider fill="#FFFDF9" />
        </div>
      </section>

      {/* 5 Recipe Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-[#FFFBEB] border border-[#FDE68A] p-10 text-center space-y-3 max-w-xl mx-auto">
            <p className="font-display text-2xl font-bold text-slate-900">
              All {cuisine.name} {category.name} recipes here are 100% Vegetarian! 🌱
            </p>
            <p className="text-sm text-slate-600">
              Switch back to All Dishes or Veg Only to see all {recipes.length} tasty recipes.
            </p>
            <button
              type="button"
              onClick={() => setDietFilter('all')}
              className="px-5 py-2.5 rounded-xl bg-[#FF4D4D] text-white font-display font-semibold text-sm cursor-pointer"
            >
              Show All Dishes
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { CategoryCard } from '../components/CategoryCard';
import { FoodDoodle } from '../components/FoodDoodles';
import { WavyDivider } from '../components/WavyDivider';
import { CATEGORY_LIST, CUISINES, type CuisineSlug } from '../data/cuisines';
import { getRecipesByCuisineAndCategory } from '../data/recipes';

/**
 * Cuisine Page showing themed banner, doodles, and 5 clickable Meal Category cards.
 */
export const CuisinePage: React.FC = () => {
  const { cuisineSlug } = useParams<{ cuisineSlug: string }>();
  const [imgError, setImgError] = useState(false);

  const cuisine = cuisineSlug ? CUISINES[cuisineSlug as CuisineSlug] : undefined;

  if (!cuisine) {
    return (
      <div className="animate-page-enter">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cuisine Not Found' }]} />
        <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold text-slate-900">
            Oops! We couldn&rsquo;t find that kitchen.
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
          { label: cuisine.name },
        ]}
        backFallback="/"
      />

      {/* Colourful Cuisine Banner */}
      <section
        className="relative overflow-hidden pt-10 pb-16 sm:pb-20"
        style={{ backgroundColor: cuisine.softBg }}
      >
        {/* Floating Cuisine Doodles */}
        <div className="hidden md:block absolute top-6 left-8 opacity-85 animate-float pointer-events-none">
          <FoodDoodle kind={cuisine.doodles[0]} className="w-12 h-12" />
        </div>
        <div className="hidden md:block absolute bottom-12 left-16 opacity-80 animate-wiggle pointer-events-none">
          <FoodDoodle kind={cuisine.doodles[1]} className="w-11 h-11" />
        </div>
        <div className="hidden md:block absolute top-8 right-12 opacity-85 animate-float-delayed pointer-events-none">
          <FoodDoodle kind={cuisine.doodles[2]} className="w-12 h-12" />
        </div>
        <div className="hidden lg:block absolute bottom-14 right-14 opacity-80 animate-spin-slow pointer-events-none">
          <FoodDoodle kind="star" className="w-10 h-10" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4">
            <p
              className="font-script text-xl sm:text-2xl"
              style={{ color: cuisine.accentHex }}
            >
              {cuisine.tagline}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 leading-tight text-balance">
              {cuisine.name} Kitchen
            </h1>
            <p className="text-base sm:text-lg text-slate-700 max-w-2xl leading-relaxed">
              {cuisine.description}
            </p>
            <p className="text-sm font-semibold text-slate-600">
              5 Meal Categories · 25 Hand-Picked Recipes
            </p>
          </div>

          <div className="lg:col-span-5">
            <div
              className="rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/3]"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              {!imgError ? (
                <img
                  src={cuisine.image}
                  alt={`${cuisine.name} culinary feast`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <FoodDoodle kind={cuisine.doodles[0]} className="w-20 h-20" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <WavyDivider fill="#FFFDF9" />
        </div>
      </section>

      {/* 5 Meal Category Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="mb-8 space-y-1">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Choose a Meal Category
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Pick a time of day to explore 5 signature {cuisine.name} dishes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {CATEGORY_LIST.map((category) => {
            const categoryRecipes = getRecipesByCuisineAndCategory(cuisine.slug, category.slug);
            const leadRecipe = categoryRecipes[0];
            if (!leadRecipe) return null;

            return (
              <CategoryCard
                key={category.slug}
                cuisine={cuisine}
                category={category}
                leadRecipe={leadRecipe}
                recipeCount={categoryRecipes.length}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
};

import React, { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Clock, Flame, Heart, Lightbulb, Users, ArrowLeft } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { DishArtwork } from '../components/DishArtwork';
import { FoodDoodle } from '../components/FoodDoodles';
import { IngredientCard } from '../components/IngredientCard';
import { RecipeCard } from '../components/RecipeCard';
import { StepCard } from '../components/StepCard';
import { WavyDivider } from '../components/WavyDivider';
import { useFavourites } from '../context/FavouritesContext';
import { CATEGORIES, CUISINES } from '../data/cuisines';
import { getRecipeById, getRelatedRecipes } from '../data/recipes';

/**
 * Full Recipe Detail Page with Hero Visual, Key Metrics, Illustrated Ingredients Grid,
 * Colourful Numbered Steps, Chef's Tip Sticker Box, Save to Favourites, and Related Recipes.
 */
export const RecipeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isFavourite, toggleFavourite } = useFavourites();

  const recipe = id ? getRecipeById(id) : undefined;
  const related = useMemo(() => (recipe ? getRelatedRecipes(recipe, 3) : []), [recipe]);

  if (!recipe) {
    return (
      <div className="animate-page-enter">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Recipe Not Found' }]} />
        <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold text-slate-900">
            Oops! That recipe slipped off the menu.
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

  const cuisine = CUISINES[recipe.cuisine];
  const category = CATEGORIES[recipe.category];
  const fav = isFavourite(recipe.id);

  return (
    <div className="animate-page-enter">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: cuisine.name, to: `/cuisine/${cuisine.slug}` },
          { label: category.name, to: `/cuisine/${cuisine.slug}/${category.slug}` },
          { label: recipe.name },
        ]}
        backFallback={`/cuisine/${cuisine.slug}/${category.slug}`}
      />

      {/* HERO RECIPE HEADER */}
      <section
        className="relative overflow-hidden pt-8 sm:pt-12 pb-16 sm:pb-20"
        style={{ backgroundColor: cuisine.softBg }}
      >
        <div className="hidden lg:block absolute top-8 right-10 opacity-80 animate-float pointer-events-none">
          <FoodDoodle kind={cuisine.doodles[0]} className="w-12 h-12" />
        </div>
        <div className="hidden lg:block absolute bottom-14 left-10 opacity-75 animate-wiggle pointer-events-none">
          <FoodDoodle kind={cuisine.doodles[1]} className="w-11 h-11" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch relative z-10">
          {/* Left Hero Visual */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
              <DishArtwork
                name={recipe.name}
                art={recipe.art}
                image={recipe.image}
                preferPhoto
                className="w-full h-full min-h-[280px]"
              />
            </div>
          </div>

          {/* Right Recipe Summary */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-md border border-white">
            <div className="space-y-4">
              {/* Veg / Non-Veg + Cuisine & Category metadata */}
              <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                  <span
                    className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center shrink-0 ${
                      recipe.veg ? 'border-emerald-600' : 'border-red-600'
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        recipe.veg ? 'bg-emerald-600' : 'bg-red-600'
                      }`}
                    />
                  </span>
                  <span>{recipe.veg ? 'Vegetarian' : 'Non-Vegetarian'}</span>
                </span>
                <span aria-hidden="true">·</span>
                <Link
                  to={`/cuisine/${cuisine.slug}`}
                  className="hover:underline font-semibold"
                  style={{ color: cuisine.badgeText }}
                >
                  {cuisine.name}
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  to={`/cuisine/${cuisine.slug}/${category.slug}`}
                  className="hover:underline"
                >
                  {category.emoji} {category.name}
                </Link>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 leading-tight text-balance">
                {recipe.name}
              </h1>

              <p className="font-script text-xl sm:text-2xl" style={{ color: cuisine.accentHex }}>
                {recipe.tagline}
              </p>

              {/* 4 Key Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#FF6B2B]" aria-hidden="true" />
                    <span>Prep Time</span>
                  </div>
                  <p className="font-display font-bold text-slate-900 mt-1 tabular-nums">
                    {recipe.prepTime}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Flame className="w-3.5 h-3.5 text-[#FF4D4D]" aria-hidden="true" />
                    <span>Cook Time</span>
                  </div>
                  <p className="font-display font-bold text-slate-900 mt-1 tabular-nums">
                    {recipe.cookTime}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Users className="w-3.5 h-3.5 text-[#0EA5E9]" aria-hidden="true" />
                    <span>Servings</span>
                  </div>
                  <p className="font-display font-bold text-slate-900 mt-1 tabular-nums">
                    {recipe.servings} people
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3">
                  <div className="text-xs text-slate-500 font-medium">Difficulty</div>
                  <p className="font-display font-bold text-slate-900 mt-1">
                    {recipe.difficulty}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => toggleFavourite(recipe.id)}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-display font-bold text-base shadow-sm transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#EC4899]/40 ${
                  fav
                    ? 'bg-[#EC4899] text-white'
                    : 'bg-[#FDF2F8] text-[#BE185D] border-2 border-[#FBCFE8] hover:bg-[#FCE7F3]'
                }`}
              >
                <Heart className={`w-5 h-5 ${fav ? 'fill-white' : ''}`} />
                <span>{fav ? 'Saved in Favourites ❤️' : 'Save to Favourites ❤️'}</span>
              </button>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-display font-semibold text-base transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Go Back</span>
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <WavyDivider fill="#FFFDF9" />
        </div>
      </section>

      {/* ILLUSTRATED INGREDIENTS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="space-y-1">
            <span className="font-script text-lg text-[#10B981]">Gather your pantry</span>
            <h2 className="font-display text-3xl font-bold text-slate-900">
              Ingredients ({recipe.ingredients.length})
            </h2>
          </div>
          <p className="text-sm text-slate-500 tabular-nums">
            Scaled for {recipe.servings} servings
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {recipe.ingredients.map((ing, idx) => (
            <IngredientCard key={`${ing.name}-${idx}`} ingredient={ing} />
          ))}
        </div>
      </section>

      {/* STEP-BY-STEP COOKING INSTRUCTIONS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="space-y-1 mb-6">
          <span className="font-script text-lg text-[#FF6B2B]">Let&rsquo;s get cooking!</span>
          <h2 className="font-display text-3xl font-bold text-slate-900">
            Step-by-Step Instructions
          </h2>
        </div>

        <div className="space-y-4">
          {recipe.steps.map((step, idx) => (
            <StepCard key={step.title} stepNumber={idx + 1} step={step} />
          ))}
        </div>

        {/* CHEF'S TIP STICKER BOX */}
        <div className="mt-10 rounded-3xl bg-[#FEF9C3] border-2 border-[#FACC15] p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div
            className="w-14 h-14 rounded-2xl bg-[#FFC300] text-slate-900 flex items-center justify-center shrink-0 shadow-sm"
            aria-hidden="true"
          >
            <Lightbulb className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <p className="font-display font-bold text-lg text-slate-900">
              Chef&rsquo;s Tip 👨‍🍳
            </p>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {recipe.tip}
            </p>
          </div>
        </div>
      </section>

      {/* YOU MAY ALSO LIKE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-t border-slate-200/70 mt-8">
        <div className="space-y-1 mb-7">
          <span className="font-script text-lg text-[#0EA5E9]">Keep the feast going</span>
          <h2 className="font-display text-3xl font-bold text-slate-900">
            You may also like
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {related.map((rel) => (
            <RecipeCard key={rel.id} recipe={rel} />
          ))}
        </div>
      </section>
    </div>
  );
};

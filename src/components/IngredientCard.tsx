import React from 'react';
import { getIngredientVisual, type IngredientVisual } from '../data/ingredients';
import type { RecipeIngredient } from '../data/recipeTypes';

interface IngredientCardProps {
  ingredient: RecipeIngredient;
}

/**
 * Illustrated Ingredient Card rendering a custom circular picture badge, ingredient name, and quantity.
 */
export const IngredientCard: React.FC<IngredientCardProps> = ({ ingredient }) => {
  const visual = getIngredientVisual(ingredient.name);

  return (
    <div className="group flex flex-col items-center text-center p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-150 hover:-translate-y-1">
      {/* Illustrated Circular Badge */}
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-3 shadow-inner border-2 transition-transform duration-200 group-hover:scale-110"
        style={{ backgroundColor: visual.bg, borderColor: visual.ring }}
        aria-hidden="true"
      >
        <IngredientIllustration visual={visual} />
      </div>

      {/* Ingredient Name */}
      <h4 className="font-display font-semibold text-sm sm:text-base text-slate-900 leading-snug">
        {ingredient.name}
      </h4>

      {/* Quantity */}
      <p className="text-xs sm:text-sm font-medium text-[#FF6B2B] mt-1 tabular-nums">
        {ingredient.quantity}
      </p>
    </div>
  );
};

function IngredientIllustration({ visual }: { visual: IngredientVisual }) {
  switch (visual.svgKind) {
    case 'salt':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <rect x="16" y="14" width="16" height="24" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <path d="M18 14C18 9 30 9 30 14" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" />
          <circle cx="21" cy="11" r="1" fill="#475569" />
          <circle cx="24" cy="10" r="1" fill="#475569" />
          <circle cx="27" cy="11" r="1" fill="#475569" />
          <path d="M20 24H28" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'oil':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path d="M20 12H28L32 22V38C32 40 30 41 24 41C18 41 16 40 16 38V22L20 12Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="21" y="8" width="6" height="4" rx="1" fill="#92400E" />
          <path d="M20 27H28" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'turmeric':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path d="M10 26H38C36 35 30 39 24 39C18 39 12 35 10 26Z" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="2.5" />
          <path d="M12 26C16 14 32 14 36 26Z" fill="#FACC15" stroke="#EAB308" strokeWidth="2" />
          <circle cx="24" cy="20" r="2" fill="#CA8A04" />
        </svg>
      );
    case 'tomato':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <circle cx="24" cy="27" r="13" fill="#FF4D4D" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M24 10V15M18 13L24 15L30 13" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M17 24C18 21 20 20 22 20" stroke="#FECACA" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'onion':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path d="M24 8V13" stroke="#84CC16" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M24 13C32 18 36 24 36 31C36 37 31 41 24 41C17 41 12 37 12 31C12 24 16 18 24 13Z" fill="#E9D5FF" stroke="#9333EA" strokeWidth="2.5" />
          <path d="M24 14C28 21 29 31 27 40M24 14C20 21 19 31 21 40" stroke="#A855F7" strokeWidth="1.5" />
        </svg>
      );
    case 'garlic':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path d="M24 9C24 14 36 20 36 30C36 37 31 40 24 40C17 40 12 37 12 30C12 20 24 14 24 9Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
          <path d="M24 12C22 21 20 30 20 39M24 12C26 21 28 30 28 39" stroke="#CBD5E1" strokeWidth="2" />
        </svg>
      );
    case 'butter':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <rect x="8" y="29" width="32" height="7" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <rect x="13" y="16" width="22" height="14" rx="3" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
          <path d="M28 16V30" stroke="#CA8A04" strokeWidth="2" />
        </svg>
      );
    case 'ghee':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <rect x="13" y="16" width="22" height="22" rx="5" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
          <rect x="16" y="11" width="16" height="5" rx="2" fill="#92400E" />
          <circle cx="24" cy="27" r="5" fill="#FEF3C7" />
        </svg>
      );
    case 'milk':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path d="M16 16L20 10H28L32 16V39H16V16Z" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="16" y="23" width="16" height="10" fill="#DBEAFE" />
          <path d="M20 10H28" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'paneer':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <rect x="10" y="20" width="16" height="16" rx="3" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.5" />
          <rect x="22" y="13" width="16" height="16" rx="3" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
        </svg>
      );
    case 'cheese':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path d="M10 34V22L36 14L38 34H10Z" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="19" cy="28" r="2.5" fill="#FEF9C3" />
          <circle cx="30" cy="25" r="3" fill="#FEF9C3" />
          <circle cx="25" cy="20" r="2" fill="#FEF9C3" />
        </svg>
      );
    case 'green-chilli':
    case 'red-chilli':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path d="M32 10C35 8 38 9 39 11" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M32 12C36 16 35 28 24 36C18 40 12 39 10 36C16 34 21 29 24 21C26 15 28 11 32 12Z"
            fill={visual.svgKind === 'green-chilli' ? '#22C55E' : '#EF4444'}
            stroke={visual.svgKind === 'green-chilli' ? '#15803D' : '#991B1B'}
            strokeWidth="2.5"
          />
        </svg>
      );
    case 'coriander':
    case 'basil':
    case 'curry-leaves':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path d="M12 38C18 28 26 20 36 12" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="20" cy="26" rx="6" ry="3.5" transform="rotate(-35 20 26)" fill="#22C55E" />
          <ellipse cx="28" cy="19" rx="6" ry="3.5" transform="rotate(-35 28 19)" fill="#16A34A" />
          <ellipse cx="27" cy="30" rx="6" ry="3.5" transform="rotate(20 27 30)" fill="#22C55E" />
        </svg>
      );
    case 'soy-sauce':
    case 'vinegar':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path d="M20 11H28L31 21V38H17V21L20 11Z" fill={visual.svgKind === 'soy-sauce' ? '#451A03' : '#BAE6FD'} stroke="#475569" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="21" y="7" width="6" height="4" rx="1" fill="#DC2626" />
          <rect x="19" y="25" width="10" height="7" rx="1" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );
    default:
      return (
        <span className="text-3xl leading-none" role="img" aria-label={visual.label}>
          {visual.icon}
        </span>
      );
  }
}

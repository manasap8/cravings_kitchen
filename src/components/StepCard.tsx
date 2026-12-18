import React from 'react';
import type { RecipeStep } from '../data/recipeTypes';

interface StepCardProps {
  stepNumber: number;
  step: RecipeStep;
  accentColor?: string;
}

const STEP_COLORS = ['#FF4D4D', '#FF6B2B', '#10B981', '#0EA5E9', '#EC4899'];

/**
 * Numbered, colourful cooking step card with a playful food doodle.
 */
export const StepCard: React.FC<StepCardProps> = ({ stepNumber, step, accentColor }) => {
  const badgeColor = accentColor ?? STEP_COLORS[(stepNumber - 1) % STEP_COLORS.length];

  return (
    <div className="flex flex-col sm:flex-row items-start gap-4 p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow duration-150">
      {/* Step Number Circle */}
      <div
        className="w-12 h-12 rounded-2xl text-white font-display font-bold text-xl flex items-center justify-center shrink-0 shadow-sm tabular-nums"
        style={{ backgroundColor: badgeColor }}
      >
        {stepNumber}
      </div>

      {/* Step Content */}
      <div className="flex-1 space-y-1.5">
        <div className="flex items-center justify-between gap-3">
          <h4 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            {step.title}
          </h4>
          <span
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-2xl shrink-0"
            aria-hidden="true"
          >
            {step.doodle}
          </span>
        </div>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {step.instruction}
        </p>
      </div>
    </div>
  );
};

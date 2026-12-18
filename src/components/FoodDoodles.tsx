import React from 'react';

export type DoodleKind =
  | 'chilli'
  | 'garlic'
  | 'onion'
  | 'tomato'
  | 'dosa'
  | 'chapati'
  | 'pizza'
  | 'noodles'
  | 'chopsticks'
  | 'spoon'
  | 'whisk'
  | 'lemon'
  | 'curry-leaf'
  | 'steam'
  | 'star'
  | 'squiggle';

interface DoodleProps {
  kind: DoodleKind;
  className?: string;
}

/**
 * Hand-drawn playful SVG food doodles for backgrounds, banners, and headings.
 */
export const FoodDoodle: React.FC<DoodleProps> = ({ kind, className = 'w-10 h-10' }) => {
  switch (kind) {
    case 'chilli':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M44 12C48 8 53 9 54 12"
            stroke="#16A34A"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M43 13C49 18 47 36 33 47C23 54 13 54 10 50C18 46 26 39 30 28C33 19 37 12 43 13Z"
            fill="#FF4D4D"
            stroke="#991B1B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M35 21C34 28 29 36 22 42" stroke="#FCA5A5" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'garlic':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 10C32 16 48 24 48 39C48 49 41 54 32 54C23 54 16 49 16 39C16 24 32 16 32 10Z"
            fill="#FFFBEB"
            stroke="#C084FC"
            strokeWidth="2.5"
          />
          <path d="M32 13C30 25 26 38 26 53M32 13C34 25 38 38 38 53" stroke="#D8B4FE" strokeWidth="2" strokeLinecap="round" />
          <path d="M29 10H35" stroke="#A855F7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'onion':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 7V14M28 9L32 14L36 9" stroke="#84CC16" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M32 14C42 20 49 28 49 39C49 49 41 55 32 55C23 55 15 49 15 39C15 28 22 20 32 14Z"
            fill="#F3E8FF"
            stroke="#9333EA"
            strokeWidth="2.5"
          />
          <path d="M32 15C38 24 40 38 37 53M32 15C26 24 24 38 27 53" stroke="#C084FC" strokeWidth="2" />
        </svg>
      );
    case 'tomato':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="36" r="19" fill="#FF4D4D" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M32 13V19M24 16L32 19L40 16M26 21L32 19L38 21" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 31C22 27 26 25 29 25" stroke="#FECACA" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'dosa':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 46L52 16C56 22 54 34 46 42C36 52 18 52 10 46Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <ellipse cx="48" cy="24" rx="5" ry="9" transform="rotate(-35 48 24)" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          <path d="M22 42L40 28M27 45L43 33" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'chapati':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="20" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
          <circle cx="24" cy="26" r="3" fill="#B45309" opacity="0.6" />
          <circle cx="39" cy="28" r="2.5" fill="#B45309" opacity="0.5" />
          <circle cx="30" cy="40" r="3.5" fill="#B45309" opacity="0.55" />
          <circle cx="42" cy="39" r="2" fill="#B45309" opacity="0.45" />
        </svg>
      );
    case 'pizza':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M14 18C26 11 40 11 50 18L32 54L14 18Z" fill="#FFC300" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M12 18C24 10 40 10 52 18" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
          <circle cx="28" cy="27" r="3.5" fill="#EF4444" />
          <circle cx="37" cy="31" r="3.5" fill="#EF4444" />
          <circle cx="32" cy="40" r="3" fill="#16A34A" />
        </svg>
      );
    case 'noodles':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M14 34H50C50 45 42 52 32 52C22 52 14 45 14 34Z" fill="#FF4D4D" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M18 33C20 26 26 24 32 27C38 30 43 25 46 33" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M22 31C25 22 35 20 41 29" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
          <path d="M36 14L48 26M42 12L52 24" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'chopsticks':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 50L50 12" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M20 54L54 18" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'spoon':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="22" cy="22" rx="8" ry="11" transform="rotate(-45 22 22)" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
          <path d="M29 29L50 50" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'whisk':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M14 50L30 34" stroke="#EC4899" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="38" cy="26" rx="8" ry="15" transform="rotate(45 38 26)" stroke="#64748B" strokeWidth="2" />
          <ellipse cx="38" cy="26" rx="4" ry="15" transform="rotate(45 38 26)" stroke="#64748B" strokeWidth="2" />
        </svg>
      );
    case 'lemon':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="32" cy="34" rx="19" ry="15" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" />
          <circle cx="32" cy="34" r="11" stroke="#FEF9C3" strokeWidth="2" />
          <path d="M32 23V45M21 34H43M24 26L40 42M40 26L24 42" stroke="#FEF08A" strokeWidth="1.5" />
        </svg>
      );
    case 'curry-leaf':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M16 48C24 36 36 24 50 14" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="26" cy="34" rx="7" ry="4" transform="rotate(-35 26 34)" fill="#22C55E" />
          <ellipse cx="36" cy="25" rx="7" ry="4" transform="rotate(-35 36 25)" fill="#16A34A" />
          <ellipse cx="33" cy="39" rx="7" ry="4" transform="rotate(20 33 39)" fill="#22C55E" />
          <ellipse cx="43" cy="30" rx="6" ry="3.5" transform="rotate(20 43 30)" fill="#16A34A" />
        </svg>
      );
    case 'steam':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M22 50C18 42 26 34 22 26C19 20 23 14 25 12" stroke="#FF6B2B" strokeWidth="3" strokeLinecap="round" />
          <path d="M34 52C30 44 38 36 34 28C31 22 35 16 37 14" stroke="#FFC300" strokeWidth="3" strokeLinecap="round" />
          <path d="M44 48C40 41 48 33 44 26" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 10L37 25L53 26L40 36L45 52L32 43L19 52L24 36L11 26L27 25L32 10Z"
            fill="#FFC300"
            stroke="#D97706"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'squiggle':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 36C14 24 22 24 26 34C30 44 38 44 42 32C46 20 54 22 56 32"
            stroke="#0EA5E9"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

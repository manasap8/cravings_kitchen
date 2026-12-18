import React from 'react';

interface WavyDividerProps {
  fill?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Playful wavy SVG section divider.
 */
export const WavyDivider: React.FC<WavyDividerProps> = ({
  fill = '#FFFDF9',
  flip = false,
  className = '',
}) => {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-12 block"
      >
        <path
          d="M0,36 C180,72 360,0 540,36 C720,72 900,0 1080,36 C1260,72 1350,24 1440,36 L1440,72 L0,72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
};

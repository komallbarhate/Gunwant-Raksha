import React from 'react';

interface TornPaperEdgeProps {
  fill?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Organic torn-paper / deckled edge SVG divider matching the luxury
 * crimson & white editorial transitions.
 */
export const TornPaperEdge: React.FC<TornPaperEdgeProps> = ({
  fill = '#FFFFFF',
  flip = false,
  className = '',
}) => {
  return (
    <svg
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-7 w-full sm:h-10 ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <path
        fill={fill}
        d="M0,26 L28,20 L54,28 L88,16 L122,29 L156,19 L194,27 L232,14 L268,26 L305,17 L344,29 L384,18 L422,26 L464,13 L502,27 L544,18 L586,28 L628,15 L672,27 L714,17 L756,29 L798,16 L840,26 L882,14 L924,28 L966,18 L1008,27 L1052,15 L1094,28 L1136,17 L1178,26 L1220,14 L1262,27 L1304,18 L1346,28 L1388,16 L1420,24 L1440,20 L1440,56 L0,56 Z"
      />
    </svg>
  );
};

import React from 'react';

interface JharokhaArchProps {
  className?: string;
  strokeColor?: string;
}

/**
 * Subtle Rajasthani-inspired scalloped jharokha arch outline
 * used as an architectural frame around hero and editorial blocks.
 */
export const JharokhaArch: React.FC<JharokhaArchProps> = ({
  className = 'w-full h-full',
  strokeColor = '#B8863B',
}) => {
  return (
    <svg
      viewBox="0 0 400 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M24 504 V200 C24 176 38 164 46 150 C52 130 68 118 82 108 C92 86 114 76 134 68 C154 46 178 30 200 20 C222 30 246 46 266 68 C286 76 308 86 318 108 C332 118 348 130 354 150 C362 164 376 176 376 200 V504 Z"
        stroke={strokeColor}
        strokeWidth="1.2"
        opacity="0.65"
      />
      <path
        d="M36 492 V204 C36 184 48 172 56 158 C62 140 76 128 90 120 C100 100 120 90 138 82 C156 62 178 48 200 38 C222 48 244 62 262 82 C280 90 300 100 310 120 C324 128 338 140 344 158 C352 172 364 184 364 204 V492 Z"
        stroke={strokeColor}
        strokeWidth="0.7"
        strokeDasharray="4 6"
        opacity="0.55"
      />
    </svg>
  );
};

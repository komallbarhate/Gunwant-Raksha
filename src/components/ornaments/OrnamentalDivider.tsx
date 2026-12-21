import React from 'react';

interface OrnamentalDividerProps {
  className?: string;
  color?: string;
  leafColor?: string;
}

export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({
  className = 'w-full max-w-xs mx-auto',
  color = '#C6A467',
  leafColor = '#7D8E75',
}) => {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 gold-hairline" />
      <svg viewBox="0 0 64 24" className="w-12 h-5 shrink-0" fill="none">
        <path
          d="M32 3 C36 9, 36 15, 32 21 C28 15, 28 9, 32 3 Z"
          stroke={color}
          strokeWidth="1.1"
          fill={color}
          fillOpacity="0.16"
        />
        <path
          d="M28 12 C21 8, 15 10, 12 12 C15 14, 21 16, 28 12 Z"
          stroke={leafColor}
          strokeWidth="1"
          fill={leafColor}
          fillOpacity="0.18"
        />
        <path
          d="M36 12 C43 8, 49 10, 52 12 C49 14, 43 16, 36 12 Z"
          stroke={leafColor}
          strokeWidth="1"
          fill={leafColor}
          fillOpacity="0.18"
        />
        <circle cx="8" cy="12" r="1.5" fill={color} />
        <circle cx="56" cy="12" r="1.5" fill={color} />
      </svg>
      <div className="h-px flex-1 gold-hairline" />
    </div>
  );
};

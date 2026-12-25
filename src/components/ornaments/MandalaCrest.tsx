import React from 'react';

interface MandalaCrestProps {
  className?: string;
  color?: string;
  accentColor?: string;
}

export const MandalaCrest: React.FC<MandalaCrestProps> = ({
  className = 'w-20 h-20',
  color = '#B8863B',
  accentColor = '#3E5C48',
}) => {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="52" stroke={color} strokeWidth="0.8" strokeDasharray="2 4" opacity="0.7" />
      <circle cx="60" cy="60" r="40" stroke={accentColor} strokeWidth="0.9" opacity="0.55" />
      <circle cx="60" cy="60" r="16" stroke={color} strokeWidth="1" opacity="0.85" />
      <circle cx="60" cy="60" r="4" fill={color} opacity="0.85" />

      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 60 60)`}>
          <path
            d="M60 14 C64 24, 64 32, 60 38 C56 32, 56 24, 60 14 Z"
            stroke={color}
            strokeWidth="0.9"
            fill={color}
            fillOpacity="0.1"
          />
          <circle cx="60" cy="9" r="1.4" fill={accentColor} opacity="0.75" />
        </g>
      ))}
    </svg>
  );
};

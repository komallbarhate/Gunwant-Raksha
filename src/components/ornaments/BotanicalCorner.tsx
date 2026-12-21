import React from 'react';

interface BotanicalCornerProps {
  className?: string;
  variant?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  color?: string;
  goldColor?: string;
}

export const BotanicalCorner: React.FC<BotanicalCornerProps> = ({
  className = 'w-28 h-28 md:w-36 md:h-36',
  variant = 'top-left',
  color = '#7D8E75',
  goldColor = '#C6A467',
}) => {
  const transformMap: Record<NonNullable<BotanicalCornerProps['variant']>, string> = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: transformMap[variant] }}
      aria-hidden="true"
    >
      {/* Delicate outer stem */}
      <path
        d="M18 158 C24 102, 54 46, 152 18"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M36 144 C46 98, 78 58, 134 40"
        stroke={goldColor}
        strokeWidth="0.9"
        strokeDasharray="3 4"
        opacity="0.7"
      />

      {/* Olive / botanical leaves along the stem */}
      <path
        d="M32 120 C16 112, 14 96, 30 92 C40 100, 40 112, 32 120 Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M46 92 C32 76, 38 60, 54 64 C58 76, 54 86, 46 92 Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M72 64 C62 46, 72 34, 86 42 C86 54, 80 62, 72 64 Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M104 42 C100 26, 114 18, 124 28 C120 38, 112 42, 104 42 Z"
        fill={color}
        fillOpacity="0.2"
        stroke={color}
        strokeWidth="1"
      />

      {/* Inner smaller leaves */}
      <path
        d="M52 114 C64 118, 72 108, 66 96 C56 98, 52 106, 52 114 Z"
        fill={goldColor}
        fillOpacity="0.2"
        stroke={goldColor}
        strokeWidth="0.9"
      />
      <path
        d="M84 78 C98 82, 104 70, 96 60 C88 64, 84 72, 84 78 Z"
        fill={goldColor}
        fillOpacity="0.2"
        stroke={goldColor}
        strokeWidth="0.9"
      />

      {/* Small floral blossom */}
      <g transform="translate(36 40)">
        <circle cx="0" cy="-7" r="4.5" fill="#EAD5CE" fillOpacity="0.7" stroke={goldColor} strokeWidth="0.7" />
        <circle cx="6.5" cy="-2" r="4.5" fill="#EAD5CE" fillOpacity="0.7" stroke={goldColor} strokeWidth="0.7" />
        <circle cx="4" cy="6" r="4.5" fill="#EAD5CE" fillOpacity="0.7" stroke={goldColor} strokeWidth="0.7" />
        <circle cx="-4" cy="6" r="4.5" fill="#EAD5CE" fillOpacity="0.7" stroke={goldColor} strokeWidth="0.7" />
        <circle cx="-6.5" cy="-2" r="4.5" fill="#EAD5CE" fillOpacity="0.7" stroke={goldColor} strokeWidth="0.7" />
        <circle cx="0" cy="0" r="2.6" fill={goldColor} />
      </g>
    </svg>
  );
};

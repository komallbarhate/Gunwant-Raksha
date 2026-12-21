import React from 'react';
import type { EventPaletteKey } from '../../config/weddingConfig';

interface EventIllustrationProps {
  kind: EventPaletteKey | 'venue';
  className?: string;
}

export const EventIllustration: React.FC<EventIllustrationProps> = ({
  kind,
  className = 'w-28 h-28',
}) => {
  if (kind === 'haldi') {
    return (
      <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
        {/* Marigold garland + Brass Urli Bowl */}
        <path
          d="M22 24 Q70 52 118 24"
          stroke="#D48C2A"
          strokeWidth="1.2"
          strokeDasharray="2 3"
          opacity="0.7"
        />
        {[32, 50, 70, 90, 108].map((cx, idx) => (
          <g key={cx} transform={`translate(${cx} ${idx === 2 ? 38 : idx === 1 || idx === 3 ? 35 : 29})`}>
            <circle r="7" fill="#F2C14E" fillOpacity="0.45" stroke="#D48C2A" strokeWidth="1" />
            <circle r="3" fill="#D48C2A" fillOpacity="0.65" />
          </g>
        ))}
        {/* Brass urli */}
        <path
          d="M36 82 C36 106, 104 106, 104 82 Z"
          fill="#E9B949"
          fillOpacity="0.22"
          stroke="#9F7D43"
          strokeWidth="1.3"
        />
        <ellipse cx="70" cy="82" rx="34" ry="7" fill="#F7DF9C" stroke="#9F7D43" strokeWidth="1.2" />
        {/* Floating marigold petals in urli */}
        <circle cx="58" cy="82" r="2.5" fill="#D48C2A" opacity="0.75" />
        <circle cx="72" cy="83" r="3" fill="#E9B949" stroke="#D48C2A" strokeWidth="0.7" />
        <circle cx="83" cy="81" r="2" fill="#D48C2A" opacity="0.75" />
        {/* Base stand */}
        <path d="M52 103 L48 112 H92 L88 103" stroke="#9F7D43" strokeWidth="1.2" />
      </svg>
    );
  }

  if (kind === 'mehendi') {
    return (
      <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
        {/* Henna-inspired paisley & botanical vine */}
        <path
          d="M70 24 C95 28, 106 54, 96 80 C88 102, 62 114, 46 100 C32 88, 36 62, 54 52 C66 46, 74 36, 70 24 Z"
          fill="#7D8E75"
          fillOpacity="0.14"
          stroke="#5E6B52"
          strokeWidth="1.3"
        />
        <path
          d="M68 42 C82 46, 86 64, 78 78 C72 90, 58 94, 52 84 C46 74, 52 60, 62 56"
          stroke="#5E6B52"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <circle cx="67" cy="70" r="7" fill="#DCE3D6" stroke="#5E6B52" strokeWidth="1" />
        <circle cx="67" cy="70" r="2.2" fill="#5E6B52" />
        {/* Henna dots around paisley */}
        {[24, 34, 46, 60, 76, 92].map((y, idx) => (
          <circle
            key={y}
            cx={104 - idx * 2}
            cy={y + 8}
            r="1.6"
            fill="#7D8E75"
            opacity="0.7"
          />
        ))}
        {/* Botanical leaves */}
        <path
          d="M28 52 C20 42, 26 32, 36 36 C38 44, 34 50, 28 52 Z"
          fill="#7D8E75"
          fillOpacity="0.25"
          stroke="#5E6B52"
          strokeWidth="0.9"
        />
        <path
          d="M108 104 C118 98, 120 86, 110 82 C104 88, 104 98, 108 104 Z"
          fill="#7D8E75"
          fillOpacity="0.25"
          stroke="#5E6B52"
          strokeWidth="0.9"
        />
      </svg>
    );
  }

  if (kind === 'sangeet') {
    return (
      <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
        {/* Dholak / Dhol illustration + musical notes */}
        <ellipse cx="42" cy="78" rx="11" ry="22" fill="#EAD5CE" fillOpacity="0.5" stroke="#9F7D43" strokeWidth="1.2" />
        <path
          d="M42 56 C60 52, 82 52, 98 58 M42 100 C60 104, 82 104, 98 98"
          stroke="#9F7D43"
          strokeWidth="1.3"
        />
        <ellipse cx="98" cy="78" rx="10" ry="20" fill="#E4CFA3" fillOpacity="0.45" stroke="#9F7D43" strokeWidth="1.2" />
        {/* Dholak rope lacing */}
        <path
          d="M48 58 L60 98 L72 56 L84 99 L94 59"
          stroke="#C6A467"
          strokeWidth="1"
          opacity="0.85"
        />
        {/* Musical notes floating above */}
        <path d="M56 40 V24 L74 20 V36" stroke="#9F7D43" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="53" cy="40" r="3" fill="#C6A467" />
        <circle cx="71" cy="36" r="3" fill="#C6A467" />
        <path d="M94 36 V23 L103 21" stroke="#D5A79D" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="91" cy="36" r="2.7" fill="#D5A79D" />
      </svg>
    );
  }

  if (kind === 'ceremony') {
    return (
      <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
        {/* Floral Mandap Arch + Sacred Kalash */}
        <path
          d="M32 114 V54 C32 34, 52 24, 70 20 C88 24, 108 34, 108 54 V114"
          stroke="#C6A467"
          strokeWidth="1.4"
        />
        <path d="M24 114 H116" stroke="#7D8E75" strokeWidth="1.2" />
        {/* Floral clusters on mandap */}
        {[34, 52, 70, 88, 106].map((x, idx) => (
          <circle
            key={x}
            cx={x}
            cy={idx === 2 ? 22 : idx === 1 || idx === 3 ? 28 : 42}
            r="4.5"
            fill="#FFFFFF"
            stroke="#C6A467"
            strokeWidth="1"
          />
        ))}
        {/* Sacred Kalash in center */}
        <path
          d="M60 98 C56 84, 62 76, 70 76 C78 76, 84 84, 80 98 Z"
          fill="#E4CFA3"
          fillOpacity="0.45"
          stroke="#9F7D43"
          strokeWidth="1.2"
        />
        <path d="M64 76 L62 70 H78 L76 76" stroke="#9F7D43" strokeWidth="1.1" />
        {/* Coconut & mango leaves */}
        <path d="M70 70 C64 62, 58 62, 56 66" stroke="#5E6B52" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M70 70 C76 62, 82 62, 84 66" stroke="#5E6B52" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="70" cy="66" r="4" fill="#EAD5CE" stroke="#9F7D43" strokeWidth="0.9" />
      </svg>
    );
  }

  // Venue architectural courtyard / palace jharokha illustration
  return (
    <svg viewBox="0 0 160 120" fill="none" className={className} aria-hidden="true">
      <path d="M16 104 H144" stroke="#7D8E75" strokeWidth="1.2" />
      <path
        d="M32 104 V56 C32 42, 44 36, 52 30 C60 22, 70 16, 80 14 C90 16, 100 22, 108 30 C116 36, 128 42, 128 56 V104"
        stroke="#C6A467"
        strokeWidth="1.3"
        fill="#F3EDE2"
        fillOpacity="0.5"
      />
      <path
        d="M54 104 V68 C54 54, 66 46, 80 42 C94 46, 106 54, 106 68 V104"
        stroke="#7D8E75"
        strokeWidth="1.1"
        fill="#FAF7F2"
      />
      <circle cx="80" cy="28" r="3" fill="#C6A467" />
    </svg>
  );
};

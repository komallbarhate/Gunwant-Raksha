import React, { useMemo } from 'react';
import { usePrefersReducedMotion } from '../styles/motion';

interface FloatingPetalsProps {
  active?: boolean;
}

interface PetalSpec {
  id: number;
  kind: 'petal' | 'spark';
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  rot: string;
  fill: string;
}

const PETAL_COLORS = ['#E8B4A8', '#E6C88A', '#D69A8E', '#C9D8CC', '#F2C79B'];

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({ active = true }) => {
  const reducedMotion = usePrefersReducedMotion();

  const petals = useMemo<PetalSpec[]>(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const count = isMobile ? 10 : 16;

    return Array.from({ length: count }, (_, i) => ({
      id: i,
      kind: i % 3 === 0 ? 'spark' : 'petal',
      left: `${(i * 100) / count + ((i * 7) % 5)}%`,
      size: i % 3 === 0 ? 7 + (i % 3) * 2 : 11 + (i % 4) * 3,
      duration: `${13 + (i % 5) * 2.5}s`,
      delay: `${-(i * 1.9)}s`,
      driftX: `${(i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 14)}px`,
      rot: `${(i % 2 === 0 ? 1 : -1) * (180 + (i % 3) * 75)}deg`,
      fill: PETAL_COLORS[i % PETAL_COLORS.length],
    }));
  }, []);

  if (!active || reducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      style={{ contain: 'layout style paint' }}
      aria-hidden="true"
    >
      {petals.map((p) => (
        <svg
          key={p.id}
          viewBox="0 0 24 24"
          className="petal-particle absolute -top-10"
          style={
            {
              left: p.left,
              width: p.size,
              height: p.size,
              '--petal-duration': p.duration,
              '--petal-delay': p.delay,
              '--petal-drift-x': p.driftX,
              '--petal-rot': p.rot,
            } as React.CSSProperties
          }
        >
          {p.kind === 'petal' ? (
            <path
              d="M12 2 C17 6, 19 14, 12 22 C5 14, 7 6, 12 2 Z"
              fill={p.fill}
              fillOpacity="0.72"
            />
          ) : (
            <path
              d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
              fill="#C6A467"
              fillOpacity="0.55"
            />
          )}
        </svg>
      ))}
    </div>
  );
};

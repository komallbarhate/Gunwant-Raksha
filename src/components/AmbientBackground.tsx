import React from 'react';
import { usePrefersReducedMotion } from '../styles/motion';
import { MandalaCrest } from './ornaments/MandalaCrest';

interface AmbientBackgroundProps {
  active?: boolean;
}

/**
 * Luminous, GPU-composited ambient background layer shown after opening the invitation.
 * Uses pre-softened radial gradients and slow rotating mandala watermarks
 * (transform + opacity only) so it stays vibrant and 60fps on mobile.
 */
export const AmbientBackground: React.FC<AmbientBackgroundProps> = ({ active = true }) => {
  const reducedMotion = usePrefersReducedMotion();

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ contain: 'layout style paint' }}
      aria-hidden="true"
    >
      {/* Warm antique brass silk wash */}
      <div
        className={`absolute -left-24 -top-24 h-[520px] w-[520px] rounded-full ${
          reducedMotion ? '' : 'animate-silk-a'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(230,200,138,0.42) 0%, rgba(230,200,138,0.12) 45%, transparent 72%)',
        }}
      />

      {/* Terracotta rose-petal silk wash */}
      <div
        className={`absolute -right-24 top-1/4 h-[560px] w-[560px] rounded-full ${
          reducedMotion ? '' : 'animate-silk-b'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(244,215,205,0.52) 0%, rgba(244,215,205,0.16) 48%, transparent 74%)',
        }}
      />

      {/* Deep mehndi-leaf mist wash */}
      <div
        className={`absolute -bottom-32 left-1/4 h-[540px] w-[540px] rounded-full ${
          reducedMotion ? '' : 'animate-silk-a'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(210,224,213,0.44) 0%, rgba(210,224,213,0.12) 48%, transparent 74%)',
        }}
      />

      {/* Subtle rotating gold mandala watermarks */}
      <div
        className={`absolute -right-28 -top-28 opacity-[0.14] ${
          reducedMotion ? '' : 'animate-mandala-slow'
        }`}
      >
        <MandalaCrest className="h-[340px] w-[340px] sm:h-[440px] sm:w-[440px]" />
      </div>

      <div
        className={`absolute -bottom-32 -left-28 opacity-[0.12] ${
          reducedMotion ? '' : 'animate-mandala-reverse'
        }`}
      >
        <MandalaCrest className="h-[320px] w-[320px] sm:h-[420px] sm:w-[420px]" />
      </div>
    </div>
  );
};

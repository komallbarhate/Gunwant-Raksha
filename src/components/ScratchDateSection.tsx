import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export const ScratchDateSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const strokeCountRef = useRef(0);

  const drawFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.globalCompositeOperation = 'source-over';

    // Champagne-gold & pearl-ivory scratchable foil
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#F5EFE6');
    grad.addColorStop(0.5, '#E7D4B5');
    grad.addColorStop(1, '#F2E8D8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle diagonal shimmer lines
    ctx.strokeStyle = 'rgba(212, 175, 99, 0.25)';
    ctx.lineWidth = 1;
    for (let x = -height; x < width + height; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }

    // Center prompt
    ctx.fillStyle = '#9A1B3A';
    ctx.font = '600 13px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH HERE TO REVEAL DATE', width / 2, height / 2 - 8);

    ctx.fillStyle = '#6E5D63';
    ctx.font = '400 11px Montserrat, sans-serif';
    ctx.fillText('Swipe with finger or mouse', width / 2, height / 2 + 14);
  }, []);

  useEffect(() => {
    drawFoil();
  }, [drawFoil]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 10 === 0) {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const step = 16;
      for (let i = 3; i < pixels.length; i += 4 * step) {
        if (pixels[i] === 0) cleared += 1;
      }
      const totalSampled = pixels.length / (4 * step);
      if (cleared / totalSampled > 0.42) {
        setRevealed(true);
      }
    }
  };

  return (
    <section
      id="scratch-date"
      className="bg-white px-5 pb-12 pt-10 text-center sm:px-8 sm:pt-14"
    >
      <div className="mx-auto max-w-md">
        <p className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#6E5D63]">
          MARK YOUR CALENDAR
        </p>

        {/* Scratch Card Container */}
        <div className="relative mx-auto mt-6 overflow-hidden rounded-2xl border border-[#E6D9D5] bg-white p-4 shadow-[0_18px_45px_-20px_rgba(154,27,58,0.22)]">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-[#6E5D63]">
            {weddingConfig.dates.dayOfWeekRange}
          </p>

          {/* Revealed Date Card underneath */}
          <div className="relative mt-3 overflow-hidden rounded-xl bg-gradient-to-br from-[#9A1B3A] via-[#A82042] to-[#7D132D] px-5 py-7 text-white">
            <p className="font-serif text-2xl font-semibold tracking-wider text-white sm:text-3xl">
              {weddingConfig.dates.revealedDateDisplay}
            </p>
            <p className="mt-1.5 font-serif text-sm italic text-[#FCEAD0]">
              {weddingConfig.dates.revealedVenueLine}
            </p>

            {/* Scratchable Foil Canvas */}
            <canvas
              ref={canvasRef}
              width={360}
              height={130}
              onPointerDown={(e) => {
                setIsDrawing(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (isDrawing) scratchAt(e.clientX, e.clientY);
              }}
              onPointerUp={() => setIsDrawing(false)}
              onPointerCancel={() => setIsDrawing(false)}
              style={{ touchAction: 'none' }}
              className={`absolute inset-0 h-full w-full cursor-pointer transition-opacity duration-500 ${
                revealed ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
              aria-label="Scratch pad to reveal the wedding date"
            />
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            {revealed ? (
              <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#9A1B3A]">
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF63]" aria-hidden="true" />
                Date Revealed — Save The Date!
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#6E5D63] underline decoration-[#D4AF63] underline-offset-4 hover:text-[#9A1B3A]"
              >
                Tap here if you prefer instant reveal
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

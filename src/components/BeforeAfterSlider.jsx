import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { optimizeMediaUrl } from '../lib/cloudinary';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Traditional Classroom',
  afterLabel = 'Smart Educational Theatre',
}) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef(null);

  const updateFromClientX = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onMouseMove={(e) => {
          if (e.buttons === 1) updateFromClientX(e.clientX);
        }}
        onClick={(e) => updateFromClientX(e.clientX)}
        onTouchMove={(e) => {
          if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
        }}
        className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-card border border-slate-200/80 select-none cursor-ew-resize bg-slate-900"
      >
        {/* Base Image: Traditional Classroom */}
        <img
          src={optimizeMediaUrl(beforeImage, { width: 1400 })}
          alt={beforeLabel}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          loading="lazy"
        />

        {/* Clipped Overlay Image: Smart Educational Theatre */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={optimizeMediaUrl(afterImage, { width: 1400 })}
            alt={afterLabel}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Labels */}
        <span className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-[var(--color-primary,#0F2347)]/85 backdrop-blur-md text-white text-xs font-bold tracking-wide uppercase">
          {afterLabel}
        </span>
        <span className="absolute top-4 right-4 z-10 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-slate-800 text-xs font-bold tracking-wide uppercase">
          {beforeLabel}
        </span>

        {/* Divider Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_16px_rgba(0,0,0,0.4)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[var(--color-primary,#0F2347)] shadow-lg flex items-center justify-center border-2 border-[var(--color-accent,#0099FF)]">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Accessible Range Control */}
      <div className="flex items-center justify-between gap-4 px-1">
        <span className="text-xs font-medium text-slate-500">
          Drag slider across the view to compare {beforeLabel} vs. {afterLabel}
        </span>
        <input
          type="range"
          min="4"
          max="96"
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare Traditional Classroom and Smart Educational Theatre"
          className="w-36 accent-[var(--color-accent,#0099FF)] cursor-pointer"
        />
      </div>
    </div>
  );
}

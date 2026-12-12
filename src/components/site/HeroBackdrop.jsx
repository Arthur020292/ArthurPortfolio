import { useEffect, useRef } from 'react';

const COLUMNS = 12;
const RULER_STEP = 100;
const rulerMarks = Array.from({ length: 25 }, (_, index) => index * RULER_STEP);

// Full-bleed hero background, styled like a design tool's canvas: layout-grid columns,
// rulers, a crosshair that follows the pointer, and two slowly breathing glows.
// Purely decorative.
export function HeroBackdrop() {
  const ref = useRef(null);
  const readoutRef = useRef(null);

  useEffect(() => {
    const backdrop = ref.current;
    const host = backdrop?.parentElement;
    if (!host || typeof window.matchMedia !== 'function') return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    let frame = 0;
    const move = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = backdrop.getBoundingClientRect();
        const x = Math.round(event.clientX - rect.left);
        const y = Math.round(event.clientY - rect.top);
        backdrop.style.setProperty('--mx', `${x}px`);
        backdrop.style.setProperty('--my', `${y}px`);
        backdrop.dataset.pointer = 'on';
        if (readoutRef.current) readoutRef.current.textContent = `${x} × ${y}`;
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      delete backdrop.dataset.pointer;
    };

    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="hero-backdrop pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      ref={ref}
    >
      <div className="hero-glow hero-glow-warm" />
      <div className="hero-glow hero-glow-cool" />

      {/* Columns span the container including its side padding, so content sits inside them. */}
      <div className="hero-columns absolute inset-y-0 left-1/2 w-full max-w-[64rem] -translate-x-1/2">
        <div className="grid h-full grid-cols-12 gap-6 max-[640px]:grid-cols-4 max-[640px]:gap-4">
          {Array.from({ length: COLUMNS }, (_, index) => (
            <span className={index >= 4 ? 'max-[640px]:hidden' : undefined} key={index} />
          ))}
        </div>
      </div>

      <div className="hero-ruler hero-ruler-top">
        {rulerMarks.map((mark) => (
          <span key={mark} style={{ left: `${mark}px` }}>
            {mark}
          </span>
        ))}
      </div>
      <div className="hero-ruler hero-ruler-left" />

      <div className="hero-crosshair">
        <span className="hero-crosshair-x" />
        <span className="hero-crosshair-y" />
        <span className="hero-crosshair-readout" ref={readoutRef} />
      </div>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}

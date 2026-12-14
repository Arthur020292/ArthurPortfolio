import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const DURATION_MS = 1100;

function parseValue(value) {
  const match = /^(\D*)([\d,]+)(.*)$/.exec(value);
  if (!match) return null;
  return { prefix: match[1], suffix: match[3], target: Number(match[2].replace(/,/g, '')) };
}

const format = (number) => number.toLocaleString('en-US');

// Shows the final value on the server and without motion; counts up once in view otherwise.
export function CountUp({ value }) {
  const parsed = parseValue(value);
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const target = parseValue(value)?.target;
    if (target === undefined || reducedMotion || typeof IntersectionObserver === 'undefined' || !ref.current) {
      setCurrent(null);
      return undefined;
    }

    let frame = 0;
    setCurrent(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / DURATION_MS);
          const eased = 1 - (1 - t) ** 3;
          setCurrent(Math.round(target * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, reducedMotion]);

  const text =
    parsed && current !== null ? `${parsed.prefix}${format(current)}${parsed.suffix}` : value;

  return (
    <span className="tabular-nums" ref={ref}>
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

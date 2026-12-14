import { useEffect, useRef, useState } from 'react';
import { pipelineSteps } from '../../data/approachContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const AUTOPLAY_MS = 3200;

export function PipelineDiagram() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const step = pipelineSteps[index];
  const total = pipelineSteps.length;
  const progress = (index / (total - 1)) * 100;

  // Start playing once the diagram scrolls into view, unless motion is reduced.
  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver === 'undefined' || !rootRef.current) {
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setIndex((current) => (current + 1) % total), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, playing, total]);

  const select = (next) => {
    setPlaying(false);
    setIndex((next + total) % total);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      select(index + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      select(index - 1);
    }
  };

  return (
    <section
      aria-label="How a change moves from ticket to release"
      className="rounded-2xl border border-line bg-surface p-6 max-[560px]:p-4"
      ref={rootRef}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-subtle uppercase">
          The life of a change
        </p>
        <button
          className="rounded-full border border-line px-3 py-1 text-[0.75rem] font-semibold text-muted transition-colors hover:text-fg"
          onClick={() => setPlaying((current) => !current)}
          type="button"
        >
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <div className="relative mt-6">
        <div
          aria-hidden="true"
          className="absolute top-[0.95rem] right-[6.25%] left-[6.25%] h-px bg-line max-[640px]:hidden"
        >
          <div
            className="h-full bg-accent transition-[width] duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <ol
          className="relative grid grid-cols-8 gap-1 max-[640px]:grid-cols-4 max-[640px]:gap-y-4"
          onKeyDown={onKeyDown}
        >
          {pipelineSteps.map((item, itemIndex) => {
            const active = itemIndex === index;
            const done = itemIndex < index;
            return (
              <li className="flex justify-center" key={item.title}>
                <button
                  aria-current={active ? 'step' : undefined}
                  className="group flex flex-col items-center gap-2 text-center"
                  onClick={() => select(itemIndex)}
                  tabIndex={active ? 0 : -1}
                  type="button"
                >
                  <span
                    className={`grid size-[1.9rem] place-items-center rounded-full border text-[0.72rem] font-bold transition-all duration-300 ${
                      active
                        ? 'scale-110 border-accent bg-accent text-bg'
                        : done
                          ? 'border-accent bg-bg text-accent'
                          : 'border-line bg-bg text-subtle group-hover:text-fg'
                    }`}
                  >
                    {itemIndex + 1}
                  </span>
                  <span
                    className={`text-[0.72rem] leading-[1.3] font-semibold transition-colors ${
                      active ? 'text-fg' : 'text-subtle group-hover:text-muted'
                    }`}
                  >
                    {item.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div aria-live="polite" className="mt-6 border-t border-line pt-5">
        <div className="pipeline-detail" key={step.title}>
          <p className="text-[0.72rem] font-semibold tracking-[0.12em] text-accent uppercase">
            {step.owner}
          </p>
          <h3 className="mt-1 font-heading text-[1.15rem] font-bold tracking-[-0.02em] text-fg">
            {step.title}
          </h3>
          <p className="mt-2 text-[0.95rem] leading-[1.7] text-muted">{step.body}</p>
        </div>
      </div>
    </section>
  );
}

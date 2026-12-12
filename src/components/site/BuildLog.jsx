import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

// Illustrative only: shows the shape of a change moving through the AI team.
const logLines = [
  { actor: 'pm', text: 'claimed “Approval reminders”' },
  { actor: 'dev-2', text: 'plan approved' },
  { actor: 'dev-2', text: '14 tests written from acceptance criteria' },
  { actor: 'reviewer', text: '2 findings, both fixed' },
  { actor: 'ci', text: 'all checks green on main' },
  { actor: 'lead', text: 'design sign-off' },
  { actor: 'release', text: 'shipped to production', done: true },
];

const LINE_MS = 850;
const HOLD_MS = 3200;

export function BuildLog() {
  const reducedMotion = usePrefersReducedMotion();
  // Render every line on the server and without motion; animate only in the browser.
  const [visible, setVisible] = useState(logLines.length);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setAnimating(false);
      setVisible(logLines.length);
      return undefined;
    }
    setAnimating(true);
    setVisible(1);
    return undefined;
  }, [reducedMotion]);

  useEffect(() => {
    if (!animating) return undefined;
    const finished = visible >= logLines.length;
    const timer = setTimeout(
      () => setVisible((current) => (current >= logLines.length ? 1 : current + 1)),
      finished ? HOLD_MS : LINE_MS
    );
    return () => clearTimeout(timer);
  }, [animating, visible]);

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-surface">
      <figcaption className="flex items-center justify-between border-b border-line px-4 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
        </span>
        <span className="font-mono text-[0.68rem] text-subtle">build.log · example</span>
      </figcaption>
      <p className="sr-only">
        Example build log: a change moves from ticket to production through an AI project
        manager, an AI developer, an AI reviewer, CI and my design sign-off.
      </p>
      <ol aria-hidden="true" className="grid gap-1 px-4 py-3 font-mono text-[0.74rem] leading-[1.6]">
        {logLines.map((line, index) => {
          const shown = index < visible;
          const latest = animating && index === visible - 1;
          return (
            <li
              className={`flex gap-3 transition-all duration-300 ${
                shown ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
              }`}
              key={`${line.actor}-${line.text}`}
            >
              <span className="w-16 shrink-0 text-accent">{line.actor}</span>
              <span className={line.done ? 'text-fg' : 'text-muted'}>
                {line.text}
                {line.done ? ' ✓' : null}
                {latest && !line.done ? <span className="build-log-caret" /> : null}
              </span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

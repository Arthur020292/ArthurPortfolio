import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

// Illustrative only: eight AI developers working on overlapping tickets. The feed loops,
// and each new line pushes the older ones up, like a terminal.
export const logLines = [
  { actor: 'pm', text: 'claimed “Approval reminders” → dev-2' },
  { actor: 'dev-2', text: 'plan approved' },
  { actor: 'pm', text: 'claimed “Bulk reassign” → dev-5' },
  { actor: 'dev-2', text: '14 tests from acceptance criteria' },
  { actor: 'dev-5', text: 'plan approved' },
  { actor: 'pm', text: 'claimed “Export to CSV” → dev-1' },
  { actor: 'dev-1', text: 'plan approved' },
  { actor: 'reviewer', text: '2 findings on “Approval reminders”' },
  { actor: 'dev-5', text: '9 tests from acceptance criteria' },
  { actor: 'dev-2', text: 'both findings fixed' },
  { actor: 'pm', text: 'claimed “Saved filters” → dev-7' },
  { actor: 'ci', text: 'all checks green · Approval reminders' },
  { actor: 'dev-7', text: 'plan approved' },
  { actor: 'dev-1', text: '11 tests from acceptance criteria' },
  { actor: 'lead', text: 'design sign-off · Approval reminders' },
  { actor: 'release', text: 'shipped “Approval reminders”', done: true },
  { actor: 'pm', text: 'claimed “Audit trail” → dev-3' },
  { actor: 'reviewer', text: 'no findings on “Bulk reassign”' },
  { actor: 'dev-3', text: 'plan approved' },
  { actor: 'dev-7', text: '12 tests from acceptance criteria' },
  { actor: 'ci', text: 'all checks green · Bulk reassign' },
  { actor: 'pm', text: 'claimed “Keyboard shortcuts” → dev-8' },
  { actor: 'lead', text: 'asked for one copy change' },
  { actor: 'dev-5', text: 'copy updated' },
  { actor: 'dev-8', text: 'plan approved' },
  { actor: 'reviewer', text: '1 finding on “Export to CSV”' },
  { actor: 'dev-1', text: 'finding fixed' },
  { actor: 'lead', text: 'design sign-off · Bulk reassign' },
  { actor: 'release', text: 'shipped “Bulk reassign”', done: true },
  { actor: 'pm', text: 'claimed “Dark mode” → dev-4' },
  { actor: 'dev-3', text: '16 tests from acceptance criteria' },
  { actor: 'dev-4', text: 'plan approved' },
  { actor: 'ci', text: 'all checks green · Export to CSV' },
  { actor: 'dev-8', text: '8 tests from acceptance criteria' },
  { actor: 'pm', text: 'claimed “Inline editing” → dev-6' },
  { actor: 'lead', text: 'design sign-off · Export to CSV' },
  { actor: 'release', text: 'shipped “Export to CSV”', done: true },
  { actor: 'dev-6', text: 'plan approved' },
  { actor: 'reviewer', text: 'no findings on “Saved filters”' },
  { actor: 'dev-4', text: '10 tests from acceptance criteria' },
  { actor: 'ci', text: 'all checks green · Saved filters' },
  { actor: 'dev-6', text: '13 tests from acceptance criteria' },
  { actor: 'lead', text: 'design sign-off · Saved filters' },
  { actor: 'release', text: 'shipped “Saved filters”', done: true },
];

const WINDOW = 8;
const LINE_MS = 1100;

const lineAt = (position) => logLines[position % logLines.length];

export function BuildLog() {
  const reducedMotion = usePrefersReducedMotion();
  // `shown` counts every line emitted so far. The server and reduced motion render a
  // still, full window; the feed only runs in the browser.
  const [shown, setShown] = useState(WINDOW);
  const [live, setLive] = useState(false);

  useEffect(() => {
    setLive(!reducedMotion);
    setShown(WINDOW);
  }, [reducedMotion]);

  useEffect(() => {
    if (!live) return undefined;
    const timer = setInterval(() => setShown((current) => current + 1), LINE_MS);
    return () => clearInterval(timer);
  }, [live]);

  // One extra line above the window lets the outgoing line slide out instead of vanishing.
  const first = Math.max(0, shown - WINDOW - 1);
  const positions = Array.from({ length: shown - first }, (_, index) => first + index);

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-surface">
      <figcaption className="flex items-center justify-between border-b border-line px-4 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
        </span>
        <span className="font-mono text-[0.68rem] text-subtle">backlog → production</span>
      </figcaption>
      <p className="sr-only">
        Example build log: an AI project manager hands tickets to eight AI developers,
        and each change goes through an AI reviewer, CI and my design sign-off before release.
      </p>
      <div aria-hidden="true" className="build-log-window px-4 py-3 font-mono text-[0.74rem]">
        <ol className={live ? 'build-log-lines build-log-push' : 'build-log-lines'} key={shown}>
          {positions.map((position, index) => {
            const line = lineAt(position);
            const latest = live && index === positions.length - 1;
            return (
              <li className={latest ? 'build-log-line build-log-new' : 'build-log-line'} key={position}>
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
      </div>
    </figure>
  );
}

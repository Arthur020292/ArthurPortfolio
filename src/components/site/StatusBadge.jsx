export function StatusBadge({ status }) {
  if (!status) {
    return null;
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2 py-0.5 text-[0.62rem] font-semibold tracking-[0.1em] text-muted uppercase">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
      {status}
    </span>
  );
}

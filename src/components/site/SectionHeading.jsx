export function SectionHeading({ children, id, intro }) {
  return (
    <div>
      <h2 className="font-heading text-[1.5rem] font-bold tracking-[-0.03em] text-fg" id={id}>
        {children}
      </h2>
      {intro ? <p className="mt-2 text-[0.95rem] leading-[1.75] text-muted">{intro}</p> : null}
    </div>
  );
}

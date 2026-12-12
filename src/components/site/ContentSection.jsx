export function ContentSection({ section }) {
  return (
    <section className="reveal">
      <h2 className="font-heading text-[1.2rem] font-bold tracking-[-0.02em] text-fg">
        {section.title}
      </h2>
      {section.body
        ? section.body.split('\n\n').map((paragraph) => (
            <p className="mt-3 text-[1rem] leading-[1.8] text-muted" key={paragraph}>
              {paragraph}
            </p>
          ))
        : null}
      {section.items?.length ? (
        <ul className="mt-3 grid list-disc gap-2 pl-5 text-[0.98rem] leading-[1.75] text-muted marker:text-subtle">
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

import { approachContent } from '../../data/approachContent';
import { getProjectPath } from '../../portfolio/routes';
import { Link } from '../../router-dom';
import { ContentSection } from './ContentSection';
import { PipelineDiagram } from './PipelineDiagram';

const caseStudies = [
  { name: 'Switchboard', note: 'Service desk, about ten weeks to production', slug: 'switchboard' },
  { name: 'CATS', note: 'Applicant tracking, 19 releases from August to October 2026', slug: 'cats' },
  { name: 'ZIP', note: 'Healthcare platform, AI agents working under privacy guardrails', slug: 'zip' },
];

export function ApproachPage() {
  return (
    <article className="container-site">
      <header className="pt-14 max-[640px]:pt-10">
        <Link className="text-[0.85rem] text-muted transition-colors hover:text-fg" to="/">
          ← Home
        </Link>
        <p className="mt-10 text-[0.72rem] font-semibold tracking-[0.14em] text-accent uppercase">
          Approach
        </p>
        <h1 className="mt-3 font-heading text-[clamp(2.2rem,5vw,3rem)] leading-[1.08] font-bold tracking-[-0.035em] text-fg">
          {approachContent.title}
        </h1>
        <p className="mt-5 text-[1.05rem] leading-[1.8] text-muted">{approachContent.summary}</p>
      </header>

      <div className="mt-10">
        <PipelineDiagram />
      </div>

      <div className="mt-12 grid gap-10 border-t border-line pt-10">
        {approachContent.sections.map((section) => (
          <ContentSection key={section.title} section={section} />
        ))}
      </div>

      <p className="mt-12 rounded-xl border border-line bg-surface p-5 text-[0.95rem] leading-[1.7] text-muted">
        The tooling, the guardrails and the failures that shaped them are easier to walk through in
        a conversation.{' '}
        <Link className="text-link" to="/#contact">
          Ask me about them
        </Link>
        .
      </p>

      <nav aria-label="Case studies" className="mt-16">
        <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-subtle uppercase">
          See it in practice
        </p>
        <ul className="mt-4 grid grid-cols-3 gap-4 max-[900px]:grid-cols-1">
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <Link
                className="group flex h-full items-center justify-between gap-4 rounded-xl border border-line p-5 transition-colors hover:bg-surface"
                to={getProjectPath(study.slug)}
              >
                <div>
                  <p className="font-heading text-[1.15rem] font-bold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent">
                    {study.name}
                  </p>
                  <p className="mt-1 text-[0.85rem] text-muted">{study.note}</p>
                </div>
                <span aria-hidden="true" className="text-subtle group-hover:text-accent">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}

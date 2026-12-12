import { getBrowseProjects } from '../../data';
import { getProjectPath } from '../../portfolio/routes';
import { Link } from '../../router-dom';
import { ContentSection } from './ContentSection';
import { CountUp } from './CountUp';
import { ScreenCarousel } from './ScreenCarousel';
import { StatusBadge } from './StatusBadge';

function renderSummaryWithLink(summary, linkText, href) {
  const index = href && linkText ? summary.indexOf(linkText) : -1;

  if (index === -1) {
    return summary;
  }

  return (
    <>
      {summary.slice(0, index)}
      <a className="text-link" href={href} rel="noreferrer" target="_blank">
        {linkText}
      </a>
      {summary.slice(index + linkText.length)}
    </>
  );
}

function getNextProject(project) {
  const projects = getBrowseProjects();
  const index = projects.findIndex((entry) => entry.slug === project.slug);

  return projects[(index + 1) % projects.length];
}

export function ProjectPage({ project }) {
  const nextProject = getNextProject(project);

  return (
    <article>
      <header className="container-site pt-14 max-[640px]:pt-10">
        <Link className="text-[0.85rem] text-muted transition-colors hover:text-fg" to="/#work">
          ← All work
        </Link>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-accent uppercase">
            {project.category}
          </p>
          <StatusBadge status={project.status} />
        </div>
        <h1 className="mt-3 font-heading text-[clamp(2.2rem,5vw,3rem)] leading-[1.08] font-bold tracking-[-0.035em] text-fg">
          {project.name}
        </h1>
        <p className="mt-5 text-[1.05rem] leading-[1.8] text-muted">
          {renderSummaryWithLink(project.shortMeta.summary, project.name, project.websiteUrl)}
        </p>
        {project.shortMeta.details.length ? (
          <dl className="mt-8 flex gap-10 border-y border-line py-5 max-[560px]:flex-col max-[560px]:gap-3">
            {project.shortMeta.details.map((item) => (
              <div className="min-w-0 flex-1" key={item.label}>
                <dt className="text-[0.7rem] font-semibold tracking-[0.12em] text-subtle uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[0.9rem] leading-[1.55] text-fg">{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {project.stats?.length ? (
          <dl
            aria-label="Project in numbers"
            className="grid grid-cols-3 gap-x-6 gap-y-5 border-b border-line py-6 max-[560px]:grid-cols-2"
          >
            {project.stats.map((stat) => (
              <div className="flex flex-col-reverse justify-end" key={stat.label}>
                <dt className="mt-1 text-[0.8rem] leading-[1.4] text-muted">{stat.label}</dt>
                <dd className="font-heading text-[1.6rem] leading-none font-bold tracking-[-0.03em] text-fg">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </header>

      <div className="container-wide mt-12">
        <ScreenCarousel key={project.slug} project={project} />
      </div>

      <div className="container-site mt-14 grid gap-10">
        {project.caseStudySections.map((section) => (
          <ContentSection key={section.title} section={section} />
        ))}

        {project.caseStudyTools.length ? (
          <section>
            <h2 className="font-heading text-[1.2rem] font-bold tracking-[-0.02em] text-fg">
              Tools
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.caseStudyTools.map((tool) => (
                <li
                  className="rounded-md border border-line bg-surface px-2.5 py-1 text-[0.82rem] text-fg"
                  key={tool}
                >
                  {tool}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      <nav aria-label="Next case study" className="container-site mt-20">
        <Link
          className="group flex items-center justify-between gap-6 rounded-xl border border-line p-6 transition-colors hover:bg-surface"
          to={getProjectPath(nextProject.slug)}
        >
          <div>
            <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-subtle uppercase">
              Next case study
            </p>
            <p className="mt-1 font-heading text-[1.3rem] font-bold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent">
              {nextProject.name}
            </p>
          </div>
          <span aria-hidden="true" className="text-[1.2rem] text-subtle group-hover:text-accent">
            →
          </span>
        </Link>
      </nav>
    </article>
  );
}

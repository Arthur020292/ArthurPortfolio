import { aboutContent, getFeaturedProjects, getMoreProjects } from '../../data';
import { APPROACH_PATH, LINKEDIN_URL, PORTFOLIO_RESUME_PATH } from '../../portfolio/constants';
import { getProjectPath } from '../../portfolio/routes';
import { Link } from '../../router-dom';
import { BuildLog } from './BuildLog';
import { ContactForm } from './ContactForm';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';
import { StatusBadge } from './StatusBadge';

function Squiggle() {
  return (
    <svg aria-hidden="true" className="h-3 w-16 text-accent" fill="none" viewBox="0 0 64 12">
      <path
        d="M2 6c4-5 8-5 12 0s8 5 12 0 8-5 12 0 8 5 12 0 8-5 12 0"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-20 pb-4 max-[640px]:pt-12">
      <h1
        className="font-heading text-[clamp(2.2rem,5vw,3rem)] leading-[1.1] font-bold tracking-[-0.035em] text-fg"
        id="hero-title"
      >
        Hey, I’m <span className="text-accent">Arthur</span>!
      </h1>
      <div className="mt-6 grid gap-4 text-[1.02rem] leading-[1.8] text-muted">
        {aboutContent.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <Link
        className="group mt-6 inline-flex items-center gap-2 text-[0.95rem] font-semibold text-fg transition-colors hover:text-accent"
        to={APPROACH_PATH}
      >
        How I build products with AI
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </Link>
      <div className="mt-8">
        <BuildLog />
      </div>
      <div className="mt-10">
        <Squiggle />
      </div>
      <div className="mt-8">
        <p className="text-[0.85rem] font-semibold text-fg">Find me on</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[0.92rem]">
          <a className="text-link" href={LINKEDIN_URL} rel="noreferrer" target="_blank">
            LinkedIn
          </a>
          <a className="text-link" href={PORTFOLIO_RESUME_PATH} rel="noreferrer" target="_blank">
            Resume (PDF)
          </a>
          <Link className="text-link" to="/#contact">
            Send a message
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ featured = false, project }) {
  const peekScreen = featured ? project.screens?.[1] : null;

  return (
    <li className="reveal">
      <Link className="group block" to={getProjectPath(project.slug)}>
        <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-line bg-surface transition-shadow duration-500 group-hover:shadow-[0_18px_40px_-24px_color-mix(in_srgb,var(--fg)_45%,transparent)]">
          <SafeImage
            alt=""
            className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            fallbackLabel={project.name}
            src={project.cardImage}
          />
          {peekScreen ? (
            <img
              alt=""
              className="card-peek absolute inset-0 size-full object-cover object-top opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
              decoding="async"
              loading="lazy"
              src={peekScreen.displaySrc}
            />
          ) : null}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h3
            className={`font-heading font-bold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent ${
              featured ? 'text-[1.35rem]' : 'text-[1.1rem]'
            }`}
          >
            {project.name}
          </h3>
          <StatusBadge status={project.status} />
        </div>
        <p className="mt-1 text-[0.68rem] font-semibold tracking-[0.12em] text-subtle uppercase">
          {project.category}
        </p>
        <p
          className={`mt-2 leading-[1.6] text-muted ${
            featured ? 'text-[0.95rem]' : 'line-clamp-2 text-[0.88rem]'
          }`}
        >
          {project.cardSummary}
        </p>
      </Link>
    </li>
  );
}

function Work() {
  const featuredProjects = getFeaturedProjects();
  const moreProjects = getMoreProjects();

  return (
    <section aria-labelledby="work" className="container-wide pt-20">
      <SectionHeading
        id="work"
        intro="Products I designed and led, from AI-built internal platforms to healthcare and service websites."
      >
        Selected work
      </SectionHeading>
      <ul className="mt-8 grid grid-cols-2 gap-x-8 gap-y-12 max-[640px]:grid-cols-1">
        {featuredProjects.map((project) => (
          <ProjectCard featured key={project.slug} project={project} />
        ))}
      </ul>

      {moreProjects.length ? (
        <>
          <h3 className="mt-20 border-t border-line pt-10 font-heading text-[1.15rem] font-bold tracking-[-0.02em] text-fg">
            More work
          </h3>
          <ul className="mt-6 grid grid-cols-3 gap-x-6 gap-y-10 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
            {moreProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}

function Skills() {
  return (
    <section aria-labelledby="skills" className="pt-20">
      <SectionHeading id="skills" intro="The tools and practices I lean on day to day.">
        Skills
      </SectionHeading>
      <ul className="mt-5 flex flex-wrap gap-2">
        {aboutContent.tools.map((tool) => (
          <li
            className="rounded-md border border-line bg-surface px-2.5 py-1 text-[0.82rem] text-fg"
            key={tool}
          >
            {tool}
          </li>
        ))}
      </ul>
      <div className="mt-8 grid grid-cols-3 gap-6 max-[640px]:grid-cols-1">
        {aboutContent.capabilityGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-[0.85rem] font-semibold text-fg">{group.title}</h3>
            <ul className="mt-2 grid gap-1 text-[0.85rem] leading-[1.6] text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section aria-labelledby="experience" className="pt-20">
      <SectionHeading id="experience">
        Work history
      </SectionHeading>
      <p className="mt-2 text-[0.95rem] leading-[1.75] text-muted">
        A short summary. The full version is in my{' '}
        <a className="text-link" href={PORTFOLIO_RESUME_PATH} rel="noreferrer" target="_blank">
          resume
        </a>
        .
      </p>
      <ol className="mt-6 border-l border-line">
        {aboutContent.experience.map((entry, index) => (
          <li className="relative pb-8 pl-6 last:pb-0" key={entry.role}>
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-[5px] size-[9px] rounded-full border-2 border-bg ${
                index === 0 ? 'bg-accent' : 'bg-subtle'
              }`}
            />
            <h3 className="text-[0.98rem] font-semibold text-fg">{entry.role}</h3>
            <p className="mt-0.5 text-[0.85rem] text-subtle">{entry.company}</p>
            <p className="mt-2 text-[0.92rem] leading-[1.7] text-muted">{entry.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  return (
    <section aria-labelledby="contact" className="pt-20">
      <SectionHeading id="contact" intro={aboutContent.ctaBody}>
        {aboutContent.ctaTitle}
      </SectionHeading>
      <div className="mt-6">
        <ContactForm />
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <div className="container-site">
        <Hero />
      </div>
      <Work />
      <div className="container-site">
        <Skills />
        <Experience />
        <Contact />
      </div>
    </>
  );
}

import { aboutContent, getFeaturedProjects, getMoreProjects } from '../../data';
import { APPROACH_PATH, LINKEDIN_URL, PORTFOLIO_RESUME_PATH } from '../../portfolio/constants';
import { getProjectPath } from '../../portfolio/routes';
import { Link } from '../../router-dom';
import { BuildLog } from './BuildLog';
import { HeroBackdrop } from './HeroBackdrop';
import { ContactForm } from './ContactForm';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';
import { StatusBadge } from './StatusBadge';

function Hero() {
  const { hero } = aboutContent;

  return (
    <div className="relative isolate overflow-x-clip">
      <HeroBackdrop />
      <section
        aria-labelledby="hero-title"
        className="container-wide grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-center gap-14 pt-24 pb-16 max-[900px]:grid-cols-1 max-[900px]:gap-14 max-[640px]:pt-14"
      >
        <div>
          <p className="text-[0.75rem] font-semibold tracking-[0.12em] text-accent uppercase">
            {hero.eyebrow}
          </p>
          <h1
            className="mt-4 font-heading text-[clamp(2.3rem,4.6vw,3.4rem)] leading-[1.06] font-bold tracking-[-0.04em] text-balance text-fg"
            id="hero-title"
          >
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[36rem] text-[1.02rem] leading-[1.8] text-muted">{hero.intro}</p>

          <dl className="mt-8 grid max-w-[34rem] grid-cols-3 gap-6 border-y border-line py-5 max-[420px]:gap-4">
            {hero.proof.map((item) => (
              <div className="flex flex-col-reverse justify-end" key={item.label}>
                <dt className="mt-1 text-[0.78rem] leading-[1.4] text-muted">{item.label}</dt>
                <dd className="font-heading text-[1.5rem] leading-none font-bold tracking-[-0.03em] text-fg">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              className="rounded-full bg-fg px-5 py-2.5 text-[0.9rem] font-semibold text-bg transition-opacity hover:opacity-85"
              to="/#work"
            >
              See the work
            </Link>
            <Link
              className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[0.9rem] font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
              to={APPROACH_PATH}
            >
              How I build with AI
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.88rem] text-muted">
            <a className="text-link crop-hover" href={LINKEDIN_URL} rel="noreferrer" target="_blank">
              LinkedIn
            </a>
            <a className="text-link crop-hover" href={PORTFOLIO_RESUME_PATH} rel="noreferrer" target="_blank">
              Resume (PDF)
            </a>
            <Link className="text-link crop-hover" to="/#contact">
              Send a message
            </Link>
          </div>
        </div>

        <div className="relative max-[900px]:max-w-[34rem]">
          <div className="relative rounded-xl shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)]">
            <BuildLog />
          </div>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ featured = false, lead = false, project }) {
  const peekScreen = featured ? project.screens?.[1] : null;

  return (
    <li
      className={`reveal ${
        lead
          ? 'col-span-6'
          : featured
          ? 'col-span-3 max-[640px]:col-span-6'
          : 'col-span-2 max-[900px]:col-span-3 max-[560px]:col-span-6'
      }`}
    >
      <Link className="group block" to={getProjectPath(project.slug)}>
        <div className="crop-frame">
          <div className={`relative ${lead ? 'aspect-[2/1] max-[640px]:aspect-[3/2]' : 'aspect-[3/2]'} overflow-hidden rounded-xl border border-line bg-surface transition-shadow duration-500 group-hover:shadow-[0_18px_40px_-24px_color-mix(in_srgb,var(--fg)_45%,transparent)]`}>
            <SafeImage
              alt=""
              className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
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
        </div>
        {project.highlight ? (
          <p className="mt-5 font-mono text-[0.74rem] text-accent">{project.highlight}</p>
        ) : null}
        <div
          className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 ${project.highlight ? 'mt-1.5' : 'mt-4'}`}
        >
          <h3
            className={`font-heading font-bold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent ${
              lead ? 'text-[1.6rem]' : featured ? 'text-[1.35rem]' : 'text-[1.1rem]'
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
            lead ? 'max-w-[40rem] text-[1rem]' : featured ? 'text-[0.95rem]' : 'line-clamp-2 text-[0.88rem] max-[560px]:line-clamp-none'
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
    <section aria-labelledby="work" className="container-wide pt-8">
      <SectionHeading
        id="work"
        intro="Products I designed and led, from AI-built internal platforms to healthcare and service websites."
      >
        Work
      </SectionHeading>
      <ul className="mt-10 grid grid-cols-6 gap-x-8 gap-y-14">
        {/* The first featured project leads full width; the rest pair up below it. */}
        {featuredProjects.map((project, index) => (
          <ProjectCard featured key={project.slug} lead={index === 0} project={project} />
        ))}
        {moreProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ul>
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
      <Hero />
      <Work />
      <div className="container-site">
        <Skills />
        <Experience />
        <Contact />
      </div>
    </>
  );
}

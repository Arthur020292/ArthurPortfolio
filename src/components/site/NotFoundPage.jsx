import { Link } from '../../router-dom';

export function NotFoundPage() {
  return (
    <section className="container-site pt-24">
      <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-accent uppercase">404</p>
      <h1 className="mt-3 font-heading text-[clamp(2.2rem,5vw,3rem)] leading-[1.1] font-bold tracking-[-0.035em] text-fg">
        This page doesn’t exist.
      </h1>
      <p className="mt-5 text-[1.02rem] leading-[1.8] text-muted">
        The page you requested could not be found.{' '}
        <Link className="text-link" to="/">
          Head back home
        </Link>{' '}
        or{' '}
        <Link className="text-link" to="/#work">
          browse the case studies
        </Link>
        .
      </p>
    </section>
  );
}

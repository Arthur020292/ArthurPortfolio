import { APPROACH_PATH, PORTFOLIO_RESUME_PATH } from '../../portfolio/constants';
import { Link } from '../../router-dom';
import { LogoMark } from './LogoMark';
import { ThemeToggle } from './ThemeToggle';

const navLinkClass =
  'crop-hover text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-muted transition-colors hover:text-fg';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <div className="container-wide flex h-16 items-center justify-between gap-6">
        <Link
          aria-label="Arthur Baduyen, home"
          className="group flex items-center gap-2.5 font-heading text-[1.02rem] font-bold tracking-[-0.02em] text-fg"
          to="/"
        >
          <LogoMark className="size-8 shrink-0" />
          <span className="max-[400px]:hidden">Arthur Baduyen</span>
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-5 max-[480px]:gap-4">
          <Link className={navLinkClass} to="/#work">
            Work
          </Link>
          <Link className={`${navLinkClass} max-[480px]:hidden`} to={APPROACH_PATH}>
            Approach
          </Link>
          <a className={navLinkClass} href={PORTFOLIO_RESUME_PATH} rel="noreferrer" target="_blank">
            Resume
          </a>
          <Link className={navLinkClass} to="/#contact">
            Contact
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

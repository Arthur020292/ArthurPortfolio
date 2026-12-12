import { LINKEDIN_URL, PORTFOLIO_RESUME_PATH, SITE_NAME } from '../../portfolio/constants';

const linkClass = 'crop-hover transition-colors hover:text-fg';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-wide flex flex-wrap items-center justify-between gap-4 py-8 text-[0.8rem] text-subtle">
        <p>
          © {new Date().getFullYear()} {SITE_NAME}
        </p>
        <div className="flex gap-6">
          <a className={linkClass} href={LINKEDIN_URL} rel="noreferrer" target="_blank">
            LinkedIn
          </a>
          <a className={linkClass} href={PORTFOLIO_RESUME_PATH} rel="noreferrer" target="_blank">
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}

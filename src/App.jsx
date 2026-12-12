import { useEffect, useMemo } from 'react';
import { ApproachPage } from './components/site/ApproachPage';
import { HomePage } from './components/site/HomePage';
import { NotFoundPage } from './components/site/NotFoundPage';
import { ProjectPage } from './components/site/ProjectPage';
import { SiteFooter } from './components/site/SiteFooter';
import { SiteHeader } from './components/site/SiteHeader';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import {
  LEGACY_DESIGN_ONE_PATH,
  LEGACY_DESIGN_TWO_PATH,
  PORTFOLIO_HOME_PATH,
} from './portfolio/constants';
import { getProjectPath, parsePortfolioRoute } from './portfolio/routes';
import { getPortfolioPageMeta } from './portfolio/seo';
import { Navigate, Route, Routes, useLocation, useParams } from './router-dom';

const WORK_ANCHOR = '/#work';
const CONTACT_ANCHOR = '/#contact';

function LegacyProjectRedirect() {
  const { slug } = useParams();

  return <Navigate replace to={slug ? getProjectPath(slug) : PORTFOLIO_HOME_PATH} />;
}

function useScrollOnNavigate() {
  const { hash, key, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ behavior: 'instant', left: 0, top: 0 });
      return undefined;
    }

    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
    });

    return () => cancelAnimationFrame(frame);
  }, [hash, key, pathname]);
}

function SitePage() {
  const { pathname } = useLocation();
  const route = useMemo(() => parsePortfolioRoute(pathname), [pathname]);
  const pageMeta = useMemo(() => getPortfolioPageMeta(route), [route]);

  useDocumentMeta(pageMeta);
  useScrollOnNavigate();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        {route.type === 'home' ? <HomePage /> : null}
        {route.type === 'approach' ? <ApproachPage /> : null}
        {route.type === 'project' ? <ProjectPage key={route.key} project={route.project} /> : null}
        {route.type === 'missing' ? <NotFoundPage /> : null}
      </main>
      <SiteFooter />
    </>
  );
}

const redirects = [
  ['/about', PORTFOLIO_HOME_PATH],
  ['/projects', WORK_ANCHOR],
  ['/contact', CONTACT_ANCHOR],
  ['/work.html', PORTFOLIO_HOME_PATH],
  [LEGACY_DESIGN_ONE_PATH, PORTFOLIO_HOME_PATH],
  [LEGACY_DESIGN_TWO_PATH, PORTFOLIO_HOME_PATH],
  [`${LEGACY_DESIGN_TWO_PATH}/about`, PORTFOLIO_HOME_PATH],
  [`${LEGACY_DESIGN_TWO_PATH}/contact`, CONTACT_ANCHOR],
  ['/designs/editorial-split', PORTFOLIO_HOME_PATH],
];

const legacyProjectPrefixes = [
  LEGACY_DESIGN_ONE_PATH,
  LEGACY_DESIGN_TWO_PATH,
  '/designs/editorial-split',
];

export function PortfolioRoutes() {
  return (
    <Routes>
      {redirects.map(([from, to]) => (
        <Route element={<Navigate replace to={to} />} key={from} path={from} />
      ))}
      {legacyProjectPrefixes.map((prefix) => (
        <Route
          element={<LegacyProjectRedirect />}
          key={prefix}
          path={`${prefix}/projects/:slug`}
        />
      ))}
      <Route element={<SitePage />} path="*" />
    </Routes>
  );
}

export default function App() {
  return <PortfolioRoutes />;
}

import { getProjectBySlug, projects } from '../data.js';
import { APPROACH_PATH, PORTFOLIO_HOME_PATH, PORTFOLIO_PROJECTS_PATH } from './constants.js';

export function getProjectPath(slug) {
  return `${PORTFOLIO_PROJECTS_PATH}${slug}/`;
}

export function parsePortfolioRoute(pathname) {
  const normalizedPath =
    pathname !== PORTFOLIO_HOME_PATH && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  if (normalizedPath === PORTFOLIO_HOME_PATH) {
    return { key: 'home', type: 'home' };
  }

  if (normalizedPath === APPROACH_PATH.slice(0, -1)) {
    return { key: 'approach', type: 'approach' };
  }

  const match = normalizedPath.match(/^\/projects\/([^/]+)$/);
  const project = match ? getProjectBySlug(match[1]) : null;

  if (project) {
    return { key: `project:${project.slug}`, project, type: 'project' };
  }

  return { key: 'missing', type: 'missing' };
}

export function getIndexableRoutes() {
  return [PORTFOLIO_HOME_PATH, APPROACH_PATH, ...projects.map((project) => getProjectPath(project.slug))];
}

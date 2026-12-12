import { getProjectPath, parsePortfolioRoute } from './routes';

describe('portfolio routes', () => {
  it('resolves the home route', () => {
    expect(parsePortfolioRoute('/')).toEqual({ key: 'home', type: 'home' });
  });

  it('resolves a known project route', () => {
    const route = parsePortfolioRoute('/projects/zip/');

    expect(route.type).toBe('project');
    expect(route.project?.slug).toBe('zip');
  });

  it('normalizes slashless project routes', () => {
    const route = parsePortfolioRoute('/projects/zip');

    expect(route.type).toBe('project');
    expect(route.project?.slug).toBe('zip');
  });

  it('treats unknown paths as missing', () => {
    expect(parsePortfolioRoute('/projects/nope/').type).toBe('missing');
    expect(parsePortfolioRoute('/whatever').type).toBe('missing');
  });

  it('builds project paths consistently', () => {
    expect(getProjectPath('zip')).toBe('/projects/zip/');
  });
});

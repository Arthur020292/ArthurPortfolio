import { getProjectBySlug } from '../data';
import { getIndexableRoutes } from './routes';
import {
  buildPortfolioStructuredData,
  getPortfolioPageMeta,
  resolveSiteUrl,
  toAbsoluteUrl,
} from './seo';

describe('portfolio seo helpers', () => {
  it('builds the canonical route list', () => {
    expect(getIndexableRoutes()).toEqual([
      '/',
      '/how-i-build/',
      '/projects/switchboard/',
      '/projects/cats/',
      '/projects/mrioa/',
      '/projects/contractsrx/',
      '/projects/chromedia/',
      '/projects/carereview/',
      '/projects/portlandpedalpower/',
      '/projects/chromedia-talent-intelligence/',
      '/projects/nlrp/',
      '/projects/spokehealth/',
      '/projects/zip/',
      '/projects/chronomedia/',
      '/projects/nester/',
      '/projects/harvest21/',
      '/projects/workrite/',
      '/projects/kidough/',
      '/projects/msp/',
    ]);
  });

  it('creates absolute urls from a site url', () => {
    expect(resolveSiteUrl('https://arthurbaduyen.dev/')).toBe('https://arthurbaduyen.dev');
    expect(toAbsoluteUrl('/projects/zip/', 'https://arthurbaduyen.dev/')).toBe(
      'https://arthurbaduyen.dev/projects/zip/'
    );
  });

  it('creates project metadata and structured data', () => {
    const route = {
      key: 'project:zip',
      project: getProjectBySlug('zip'),
      type: 'project',
    };
    const meta = getPortfolioPageMeta(route);
    const structuredData = buildPortfolioStructuredData(meta, 'https://arthurbaduyen.dev');

    expect(meta.path).toBe('/projects/zip/');
    expect(meta.title).toContain('Product Designer');
    expect(structuredData['@type']).toBe('CreativeWork');
    expect(structuredData.url).toBe('https://arthurbaduyen.dev/projects/zip/');
  });

  it('creates product-designer-led home metadata and person schema', () => {
    const meta = getPortfolioPageMeta({ key: 'home', type: 'home' });
    const structuredData = buildPortfolioStructuredData(meta, 'https://arthurbaduyen.dev');

    expect(meta.title).toBe('Arthur Baduyen | Product Designer Who Builds with AI');
    expect(meta.description).toContain('Product Designer');
    expect(structuredData['@graph'][0].jobTitle).toBe('Senior Product Designer');
  });

  it('creates indexable metadata for the approach page', () => {
    const meta = getPortfolioPageMeta({ key: 'approach', type: 'approach' });

    expect(meta.path).toBe('/how-i-build/');
    expect(meta.robots).toBe('index,follow,max-image-preview:large');
    expect(meta.title).toBe('How I Build Products with AI | Arthur Baduyen');
  });

  it('creates noindex metadata for missing routes', () => {
    const meta = getPortfolioPageMeta({ key: 'missing', type: 'missing' });
    const structuredData = buildPortfolioStructuredData(meta, 'https://arthurbaduyen.dev');

    expect(meta.path).toBe('/404/');
    expect(meta.robots).toBe('noindex,follow');
    expect(meta.ogType).toBe('website');
    expect(structuredData['@graph'][2]['@type']).toBe('WebPage');
    expect(structuredData['@graph'][2].url).toBe('https://arthurbaduyen.dev/404/');
  });

  it('lists case studies in the home page schema', () => {
    const meta = getPortfolioPageMeta({ key: 'home', type: 'home' });
    const structuredData = buildPortfolioStructuredData(meta, 'https://arthurbaduyen.dev');
    const workList = structuredData['@graph'].find((node) => node['@type'] === 'ItemList');

    expect(workList.itemListElement).toHaveLength(
      getIndexableRoutes().filter((path) => path.startsWith('/projects/')).length
    );
    expect(workList.itemListElement[0].url).toMatch(
      /^https:\/\/arthurbaduyen\.dev\/projects\/[^/]+\/$/
    );
  });
});

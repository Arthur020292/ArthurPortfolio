/* @vitest-environment jsdom */

import { beforeAll, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { getBrowseProjects } from './data';

function renderAt(pathname) {
  return render(
    <MemoryRouter initialEntries={[pathname]}>
      <App />
    </MemoryRouter>
  );
}

describe('site pages', () => {
  beforeAll(() => {
    window.scrollTo = () => {};
  });

  it('renders every home section on one page', () => {
    renderAt('/');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('I design products and lead the AI teams that build them.');
    for (const id of ['work', 'skills', 'experience', 'contact']) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }
    expect(screen.getByRole('button', { name: 'Send message' })).toBeInTheDocument();
  });

  it('lists every project with a link to its case study', () => {
    renderAt('/');

    for (const project of getBrowseProjects()) {
      expect(screen.getByRole('link', { name: new RegExp(project.name) })).toHaveAttribute(
        'href',
        `/projects/${project.slug}/`
      );
    }
  });

  it('renders a case study with a link to the next one', () => {
    renderAt('/projects/zip/');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ZIP');
    expect(screen.getByRole('navigation', { name: 'Next case study' })).toBeInTheDocument();
  });

  it('shows project stats only when a project has them', () => {
    const { unmount } = renderAt('/projects/switchboard/');

    expect(document.querySelector('dl[aria-label="Project in numbers"]')).toHaveTextContent(
      'architecture decision records'
    );
    unmount();

    renderAt('/projects/chronomedia/');
    expect(document.querySelector('dl[aria-label="Project in numbers"]')).toBeNull();
  });

  it('shows case study screens in one carousel', () => {
    renderAt('/projects/switchboard/');

    const carousel = screen.getByRole('region', { name: 'Switchboard screens' });
    const total = getBrowseProjects().find((project) => project.slug === 'switchboard').screens.length;

    expect(carousel).toHaveTextContent(`1 / ${total}`);
    fireEvent.click(screen.getByRole('button', { name: 'Next screen' }));
    expect(carousel).toHaveTextContent(`2 / ${total}`);
    fireEvent.click(screen.getByRole('button', { name: 'Previous screen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Previous screen' }));
    expect(carousel).toHaveTextContent(`${total} / ${total}`);
    fireEvent.keyDown(carousel, { key: 'ArrowRight' });
    expect(carousel).toHaveTextContent(`1 / ${total}`);
    fireEvent.click(screen.getByRole('button', { name: /^Show screen 3:/ }));
    expect(carousel).toHaveTextContent(`3 / ${total}`);
  });

  it('renders the approach page with links to both AI-built case studies', () => {
    renderAt('/how-i-build/');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('How I build products with AI');
    const caseStudies = screen.getByRole('navigation', { name: 'Case studies' });
    expect(caseStudies.querySelector('a[href="/projects/switchboard/"]')).toBeInTheDocument();
    expect(caseStudies.querySelector('a[href="/projects/cats/"]')).toBeInTheDocument();
  });

  it('steps through the pipeline diagram on the approach page', () => {
    renderAt('/how-i-build/');

    const diagram = screen.getByRole('region', { name: 'How a change moves from ticket to release' });
    expect(diagram).toHaveTextContent('AI project manager');
    fireEvent.click(screen.getByRole('button', { name: /Sign-off/ }));
    expect(screen.getByRole('button', { name: /Sign-off/ })).toHaveAttribute('aria-current', 'step');
    expect(diagram).toHaveTextContent('local preview with demo data');
    fireEvent.keyDown(screen.getByRole('button', { name: /Sign-off/ }), { key: 'ArrowRight' });
    expect(screen.getByRole('button', { name: /Release/ })).toHaveAttribute('aria-current', 'step');
  });

  it('shows the example build log in the hero', () => {
    renderAt('/');

    expect(screen.getByText(/Example build log/)).toBeInTheDocument();
  });

  it('lists all work in one section with featured projects first and highlighted', () => {
    renderAt('/');

    expect(screen.getByRole('heading', { name: 'Work', level: 2 })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'More work' })).not.toBeInTheDocument();
    expect(screen.getByText('10 weeks to production')).toBeInTheDocument();
  });

  it('sends old contact and projects pages to home', () => {
    renderAt('/contact/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('I design products and lead the AI teams that build them.');
  });

  it('shows a 404 for unknown paths', () => {
    renderAt('/nope');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('This page doesn’t exist.');
  });
});

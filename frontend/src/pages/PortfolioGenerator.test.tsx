// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { webUrl } from '../lib/portfolio';
import { PortfolioColorful } from './PortfolioColorful';
import { PortfolioDark } from './PortfolioDark';
import { DEMO_PORTFOLIO } from '../data/demoPortfolio';
import { PortfolioEditor } from './PortfolioGenerator';
import { PortfolioGlass } from './PortfolioGlass';
import { PortfolioMinimal } from './PortfolioMinimal';
import { PortfolioProfessional } from './PortfolioProfessional';

afterEach(cleanup);

const type = (element: HTMLElement, value: string) => fireEvent.change(element, { target: { value } });

describe('générateur de portfolio', () => {
  it.each(['Minimal', 'Sombre', 'Coloré', 'Classique', 'Verre'])(
    "affiche les données saisies dans l'aperçu du thème %s",
    (theme) => {
      render(<PortfolioEditor initial={DEMO_PORTFOLIO} />, { wrapper: MemoryRouter });
      fireEvent.click(screen.getByRole('button', { name: theme }));
      type(screen.getByLabelText('Nom complet'), 'Inès Benali');
      type(screen.getAllByLabelText('Titre')[0], 'Carte des bibliothèques');
      type(screen.getAllByLabelText(/^Technologies/)[0], 'Svelte, Rust, ');
      type(screen.getAllByLabelText('Poste')[0], 'Ingénieure cartographie');
      fireEvent.click(screen.getByRole('button', { name: 'Voir la page' }));

      const preview = within(screen.getByTestId('portfolio-preview'));
      expect(preview.getAllByText(/Inès Benali/).length).toBeGreaterThan(0);
      expect(preview.getByText('Carte des bibliothèques')).toBeTruthy();
      expect(preview.getAllByText(/Svelte/).length).toBeGreaterThan(0);
      expect(preview.getByText('Ingénieure cartographie')).toBeTruthy();
      // Modifier une expérience ne touche pas les autres.
      expect(preview.getByText('Tutrice en algorithmique')).toBeTruthy();
      expect(preview.queryByText(/Sophie Martin/)).toBeNull();
    },
  );

  it('laisse taper une virgule dans les technologies', () => {
    render(<PortfolioEditor initial={DEMO_PORTFOLIO} />, { wrapper: MemoryRouter });
    const input = screen.getAllByLabelText<HTMLInputElement>(/^Technologies/)[0];
    type(input, 'React,');
    expect(input.value).toBe('React,');
  });
});

describe('vitrines publiques', () => {
  it.each([PortfolioMinimal, PortfolioDark, PortfolioColorful, PortfolioProfessional, PortfolioGlass])(
    'affichent le profil de démonstration sans données (%o)',
    (Theme) => {
      render(<Theme />);
      expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Sophie Martin');
    },
  );
});

describe('webUrl', () => {
  it('complète une adresse et refuse les autres protocoles', () => {
    expect(webUrl('monsite.fr')).toBe('https://monsite.fr');
    expect(webUrl('http://localhost:3000')).toBe('http://localhost:3000');
    expect(webUrl('localhost:3000')).toBe('https://localhost:3000');
    expect(webUrl('javascript:alert(1)')).toBeUndefined();
    expect(webUrl('  ')).toBeUndefined();
  });
});

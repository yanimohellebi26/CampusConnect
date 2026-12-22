// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { webUrl } from '../lib/portfolio';
import { PortfolioColorful } from './PortfolioColorful';
import { PortfolioDark } from './PortfolioDark';
import { PortfolioGenerator } from './PortfolioGenerator';
import { PortfolioGlass } from './PortfolioGlass';
import { PortfolioMinimal } from './PortfolioMinimal';
import { PortfolioProfessional } from './PortfolioProfessional';

afterEach(cleanup);

const type = (element: HTMLElement, value: string) => fireEvent.change(element, { target: { value } });

describe('générateur de portfolio', () => {
  it.each(['Minimal', 'Dark', 'Colorful', 'Professional', 'Glassmorphism'])(
    "affiche les données saisies dans l'aperçu du thème %s",
    (theme) => {
      render(<PortfolioGenerator />);
      fireEvent.click(screen.getByText(theme));
      type(screen.getByLabelText('Nom complet'), 'Inès Benali');
      type(screen.getAllByLabelText('Titre')[0], 'Carte des bibliothèques');
      type(screen.getAllByLabelText(/^Technologies/)[0], 'Svelte, Rust, ');
      type(screen.getAllByLabelText('Poste')[0], 'Ingénieure cartographie');
      fireEvent.click(screen.getByRole('button', { name: 'Prévisualiser' }));

      const preview = within(screen.getByTestId('portfolio-preview'));
      expect(preview.getAllByText(/Inès Benali/).length).toBeGreaterThan(0);
      expect(preview.getByText('Carte des bibliothèques')).toBeTruthy();
      expect(preview.getAllByText(/Svelte/).length).toBeGreaterThan(0);
      expect(preview.getByText('Ingénieure cartographie')).toBeTruthy();
      // Modifier une expérience ne touche pas les autres.
      expect(preview.getByText('Stagiaire Développeur')).toBeTruthy();
      expect(preview.queryByText(/Sophie Martin|Alex Martin/)).toBeNull();
    },
  );

  it('laisse taper une virgule dans les technologies', () => {
    render(<PortfolioGenerator />);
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

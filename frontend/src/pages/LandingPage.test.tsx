// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { useAuthStore } from '../stores/authStore';
import { LandingPage } from './LandingPage';
import { LoginPage } from './LoginPage';

afterEach(cleanup);

describe("page d'accueil", () => {
  it('se présente comme un prototype et ouvre le mode visiteur', () => {
    render(
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<p>Tableau de bord</p>} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText('Prototype, données de démonstration')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Explorer en visiteur' }));
    expect(screen.getByText('Tableau de bord')).toBeTruthy();
    expect(useAuthStore.getState().isVisitor).toBe(true);
  });

  it.each([LandingPage, LoginPage])("n'annonce ni fréquentation ni satisfaction inventées (%o)", (Page) => {
    const { container } = render(<Page />, { wrapper: MemoryRouter });
    expect(container.textContent).not.toMatch(/\d\+|\d\s?%|des milliers|utilisateurs|satisf/i);
  });
});

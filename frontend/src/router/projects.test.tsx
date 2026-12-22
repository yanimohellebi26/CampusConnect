// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { RouterProvider } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useAuthStore } from '../stores/authStore';
import { router } from './index';

describe('navigation des projets, avec les routes réelles', () => {
  beforeEach(async () => {
    // jsdom n'implémente pas le défilement utilisé par l'assistant.
    Element.prototype.scrollIntoView = () => {};
    useAuthStore.getState().enterVisitorMode();
    await act(() => router.navigate('/projects'));
  });
  afterEach(cleanup);

  const open = async (title: string) => {
    fireEvent.click(await screen.findByRole('link', { name: new RegExp(title) }));
    expect((await screen.findByRole('heading', { level: 1, name: title })).textContent).toBe(title);
    return router.state.location.pathname;
  };

  it('ouvre le projet cliqué sous /projects/<id>, sans retour à l’accueil', async () => {
    render(<RouterProvider router={router} />);
    expect(await open('Plateforme E-commerce')).toBe('/projects/plateforme-e-commerce');
    fireEvent.click(screen.getByRole('link', { name: 'Retour aux projets' }));
    expect(await open('Jeu Mobile 2D')).toBe('/projects/jeu-mobile-2d');
  });

  it('signale un identifiant inconnu', async () => {
    await act(() => router.navigate('/projects/inconnu'));
    render(<RouterProvider router={router} />);
    expect(await screen.findByRole('heading', { level: 1, name: 'Projet introuvable' })).toBeTruthy();
  });

  it('publie un commentaire local', async () => {
    await act(() => router.navigate('/projects/jeu-mobile-2d'));
    render(<RouterProvider router={router} />);
    fireEvent.change(await screen.findByLabelText('Ajouter un commentaire'), { target: { value: 'Beau projet' } });
    fireEvent.click(screen.getByRole('button', { name: 'Publier' }));
    expect(screen.getByText('Beau projet')).toBeTruthy();
    expect(screen.getByText('Commentaires (1)')).toBeTruthy();
  });
});

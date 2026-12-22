// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { ChatPage } from './ChatPage';
import { EventsPage } from './EventsPage';
import { OpportunitiesPage } from './OpportunitiesPage';
import { ProjectsPage } from './ProjectsPage';
import { ResourcesPage } from './ResourcesPage';

afterEach(cleanup);

const type = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
const count = () => screen.getByRole('status').textContent;

describe('page Projets', () => {
  const setup = () => render(<ProjectsPage />, { wrapper: MemoryRouter });

  it('filtre par technologie, met le compteur à jour et retire le filtre', () => {
    setup();
    expect(count()).toBe('6 projets trouvés');
    fireEvent.click(screen.getByRole('checkbox', { name: 'Docker' }));
    expect(count()).toBe('2 projets trouvés');
    expect(screen.getAllByRole('link')).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: 'Retirer le filtre Docker' }));
    expect(count()).toBe('6 projets trouvés');
  });

  it('combine technologie, catégorie et statut', () => {
    setup();
    fireEvent.click(screen.getByRole('checkbox', { name: 'Docker' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'IA/ML' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'En cours' }));
    expect(count()).toBe('1 projet trouvé');
    fireEvent.click(screen.getByRole('checkbox', { name: 'Jeux' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'IA/ML' }));
    expect(count()).toBe('Aucun projet ne correspond à ces critères');
  });

  it('recherche sans tenir compte des accents ni de la casse', () => {
    setup();
    type('Rechercher un projet', 'SYSTEME de recommandation');
    expect(count()).toBe('1 projet trouvé');
    expect(screen.getByText('Système de Recommandation ML')).toBeTruthy();
  });
});

describe('page Ressources', () => {
  it('filtre avec la recherche', () => {
    render(<ResourcesPage />);
    expect(count()).toBe('6 ressources disponibles');
    type('Rechercher une ressource', 'java');
    expect(count()).toBe('1 ressource disponible');
    type('Rechercher une ressource', 'introuvable');
    expect(count()).toBe('Aucune ressource ne correspond à ces critères');
  });
});

describe('page Discussions', () => {
  it('ajoute le message envoyé au fil du salon ouvert', () => {
    render(<ChatPage />);
    const log = within(screen.getByRole('log'));
    type('Votre message', 'Merci, je teste MergeSort');
    fireEvent.click(screen.getByRole('button', { name: 'Envoyer' }));
    expect(log.getByText('Merci, je teste MergeSort')).toBeTruthy();
    expect(screen.getByLabelText<HTMLInputElement>('Votre message').value).toBe('');

    fireEvent.click(screen.getByRole('button', { name: /web-dev/ }));
    expect(log.queryByText('Merci, je teste MergeSort')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /algorithmique/ }));
    expect(log.getByText('Merci, je teste MergeSort')).toBeTruthy();
  });

  it("n'envoie pas de message vide", () => {
    render(<ChatPage />);
    type('Votre message', '   ');
    expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Envoyer' }).disabled).toBe(true);
  });
});

describe('actions non réalisées', () => {
  it('filtre les événements par catégorie et désactive les inscriptions', () => {
    render(<EventsPage />);
    fireEvent.click(screen.getByRole('button', { name: 'Hackathon (1)' }));
    const signUp = screen.getAllByRole<HTMLButtonElement>('button', { name: /S'inscrire/ });
    expect(signUp).toHaveLength(1);
    expect(signUp[0].disabled).toBe(true);
    expect(signUp[0].textContent).toContain('prototype');
    expect(screen.getByRole<HTMLButtonElement>('button', { name: /Créer un événement/ }).disabled).toBe(true);
  });

  it('ne laisse aucun bouton actif sans effet sur la page Opportunités', () => {
    render(<OpportunitiesPage />);
    const buttons = screen.getAllByRole<HTMLButtonElement>('button');
    expect(buttons.length).toBeGreaterThan(0);
    expect(buttons.every((button) => button.disabled && button.textContent?.includes('prototype'))).toBe(true);
  });
});

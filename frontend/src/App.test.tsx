// @vitest-environment jsdom
import { QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { routes } from './App';
import { queryClient } from './campus/queries';
import { useSession } from './campus/session';

/** Requêtes parties pendant le test, « GET /api/v1/health ». */
let requests: string[];
let replies: Record<string, { status?: number; body: unknown }>;

beforeEach(() => {
  requests = [];
  replies = { 'GET /api/v1/health': { body: { accounts: false } } };
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
  vi.stubGlobal('fetch', async (url: string, options: RequestInit = {}) => {
    const key = `${options.method ?? 'GET'} ${url}`;
    requests.push(key);
    const reply = replies[key] ?? { status: 404, body: {} };
    return new Response(JSON.stringify(reply.body), { status: reply.status ?? 200 });
  });
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  queryClient.clear();
  useSession.setState({ mode: 'loading', me: null });
  vi.unstubAllGlobals();
});

async function open(path: string, mode: 'visitor' | 'member' | null = 'visitor') {
  if (mode) localStorage.setItem('campus-session', mode);
  await useSession.getState().restore();
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return router;
}

const poster = async (id: string) => {
  await waitFor(() => expect(document.getElementById(id)).toBeTruthy());
  return within(document.getElementById(id)!);
};

describe('mode visiteur', () => {
  it("n'envoie aucune requête pendant tout le parcours", async () => {
    const router = await open('/dashboard');
    expect(await screen.findByText('Projets qui cherchent du monde')).toBeTruthy();
    await router.navigate('/events');
    fireEvent.click((await poster('atelier-git')).getByRole('button', { name: /Venir à/ }));
    expect(await (await poster('atelier-git')).findByText('inscrit')).toBeTruthy();

    await router.navigate('/projects/salles-libres');
    fireEvent.click(await screen.findByRole('button', { name: 'Postuler' }));
    fireEvent.change(await screen.findByLabelText('Message à Inès'), { target: { value: 'Je connais bien React.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Envoyer ma candidature' }));
    expect(await screen.findByRole('heading', { name: 'Candidature envoyée' })).toBeTruthy();

    await router.navigate('/projects/new');
    fireEvent.change(await screen.findByLabelText('Titre'), { target: { value: 'Horloge à marée' } });
    fireEvent.change(screen.getByLabelText('Le projet'), { target: { value: 'Affiche la marée du port voisin.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Accrocher l’affiche' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Horloge à marée' })).toBeTruthy();

    await router.navigate('/events/new');
    fireEvent.change(await screen.findByLabelText('Titre'), { target: { value: 'Marée basse' } });
    fireEvent.change(screen.getByLabelText('Ce qui s’y passe'), { target: { value: 'On ramasse des coques.' } });
    fireEvent.change(screen.getByLabelText('Salle ou lieu'), { target: { value: 'La plage' } });
    fireEvent.change(screen.getByLabelText('Date'), { target: { value: '2099-06-01' } });
    fireEvent.click(screen.getByRole('button', { name: 'Accrocher l’affiche' }));
    // L'aperçu du formulaire porte déjà ce titre : on attend d'être revenu à l'agenda.
    expect(await screen.findByRole('heading', { level: 1, name: 'Agenda' })).toBeTruthy();
    expect(screen.getByText('Marée basse')).toBeTruthy();

    await router.navigate('/chat/ia');
    fireEvent.change(await screen.findByLabelText('Message dans ia'), { target: { value: 'Bonjour !' } });
    fireEvent.click(screen.getByRole('button', { name: 'Envoyer' }));
    expect(await screen.findByText('Bonjour !')).toBeTruthy();

    await router.navigate('/profile');
    fireEvent.click(await screen.findByRole('button', { name: 'Modifier' }));
    fireEvent.change(screen.getByLabelText('Prénom'), { target: { value: 'Camille' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Camille Martin' })).toBeTruthy();

    expect(requests).toEqual([]);
  });

  it('retrouve son inscription dans le suivi, et peut l’annuler', async () => {
    const router = await open('/events');
    fireEvent.click((await poster('cafe-stages')).getByRole('button', { name: /Venir à/ }));
    await (await poster('cafe-stages')).findByText('inscrit');
    await router.navigate('/dashboard');
    const followUp = within((await screen.findByRole('heading', { name: 'Mon suivi' })).closest('section')!);
    expect(await followUp.findByText('Café des stages')).toBeTruthy();

    await router.navigate('/events');
    fireEvent.click((await poster('cafe-stages')).getByRole('button', { name: 'Je ne viens plus' }));
    await waitFor(async () => expect((await poster('cafe-stages')).queryByText('inscrit')).toBeNull());
  });

  it('accepte une candidature à son projet', async () => {
    await open('/projects/donjon-bu');
    fireEvent.click(await screen.findByRole('button', { name: 'Accepter Nora' }));
    expect(await screen.findByText('1 place dans l’équipe')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Accepter Nora' })).toBeNull();
  });

  it('filtre les projets, et sait dire que rien ne correspond', async () => {
    const router = await open('/projects');
    await poster('salles-libres');
    const shown = () => document.querySelectorAll('.project');
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'godot' } });
    expect(shown()).toHaveLength(1);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'cobol' } });
    fireEvent.click(screen.getByRole('button', { name: 'Effacer les filtres' }));
    expect(shown()).toHaveLength(10);
    fireEvent.click(screen.getByRole('radio', { name: 'IA' }));
    expect(shown()).toHaveLength(3);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Avec des places' }));
    expect(shown()).toHaveLength(2);
    expect(router.state.location.search).toBe('?type=IA&places=1');
  });

  it('montre autant de languettes que de places', async () => {
    await open('/events');
    await poster('atelier-git');
    const left = () => document.querySelectorAll('#atelier-git .tab:not(.tab--gone):not(.tab--falling)').length;
    expect(left()).toBe(4);
    fireEvent.click(document.querySelector('#atelier-git .tab:not(.tab--gone)')!);
    await waitFor(() => expect(left()).toBe(3));
  });

  it('ouvre une adresse directe, une ancienne adresse, un projet inconnu', async () => {
    const router = await open('/internships');
    expect(await screen.findByRole('heading', { level: 1, name: 'Annonces' })).toBeTruthy();
    expect(document.title).toBe('Annonces, CampusConnect');
    await router.navigate('/projects/inconnu');
    expect(await screen.findByText('Ce projet n’existe plus', {}, { timeout: 4000 })).toBeTruthy();
  });
});

describe('assistant', () => {
  const askFor = async (question: string) => {
    fireEvent.click(await screen.findByRole('button', { name: 'Rechercher' }));
    fireEvent.change(screen.getByLabelText('Votre demande'), { target: { value: question } });
    fireEvent.click(screen.getByRole('button', { name: 'Chercher' }));
  };

  it('affiche les fiches choisies par le modèle, cliquables', async () => {
    replies['POST /api/assistant'] = {
      body: {
        mode: 'modele',
        message: 'Ce projet cherche du son.',
        cards: [{ id: 'projet:donjon-bu', type: 'projet', title: 'Donjon de la BU', detail: 'Jeux', href: '/projects/donjon-bu' }],
      },
    };
    const router = await open('/projects');
    await askFor('du son');
    const answer = await within(screen.getByLabelText('Recherche')).findByRole('link', { name: /Donjon de la BU/ });
    fireEvent.click(answer);
    await waitFor(() => expect(router.state.location.pathname).toBe('/projects/donjon-bu'));
  });

  it('cherche par mots et le dit quand le serveur ne répond pas', async () => {
    await open('/projects');
    await askFor('jointures sql');
    const panel = within(screen.getByLabelText('Recherche'));
    expect(await panel.findByText(/recherche par mots/)).toBeTruthy();
    expect(panel.getByRole('link', { name: /Les jointures SQL/ })).toBeTruthy();
  });
});

describe('accueil public', () => {
  it('ouvre en visiteur la fiche que l’on a choisie', async () => {
    const router = await open('/', null);
    fireEvent.click(await screen.findByRole('link', { name: 'Correcteur SQL pour les TD' }));
    expect(await screen.findByRole('button', { name: 'Postuler' })).toBeTruthy();
    expect(router.state.location.pathname).toBe('/projects/correcteur-sql');
  });
});

describe('entrée', () => {
  it("n'offre que la visite quand les comptes sont fermés", async () => {
    const router = await open('/projects/velobus', null);
    expect(await screen.findByText(/Les comptes ne sont pas ouverts/)).toBeTruthy();
    expect(screen.queryByLabelText('Mot de passe')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Explorer en visiteur' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/projects/velobus'));
  });

  it('ouvre un compte quand le serveur les accepte, puis lit l’API', async () => {
    const me = { id: 'u1', email: 'a@b.example', firstName: 'Ada', lastName: 'L', headline: '', bio: '', skills: [], createdAt: '' };
    replies['GET /api/v1/health'] = { body: { accounts: true } };
    replies['POST /api/v1/auth/login'] = { body: me };
    replies['GET /api/v1/projects'] = { body: [] };
    replies['GET /api/v1/events'] = { body: [] };
    const router = await open('/login?suite=/projects', null);
    fireEvent.change(await screen.findByLabelText('Adresse e-mail'), { target: { value: 'a@b.example' } });
    fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'un-long-secret' } });
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
    expect(await screen.findByText('Aucun projet pour l’instant')).toBeTruthy();
    expect(router.state.location.pathname).toBe('/projects');
    expect(requests).toContain('GET /api/v1/projects');
  });

  it.each(['//pirate.example', 'https://pirate.example', '/\\pirate.example'])(
    'refuse de renvoyer vers %s après la connexion',
    async (suite) => {
      const router = await open(`/login?suite=${encodeURIComponent(suite)}`, null);
      fireEvent.click(screen.getByRole('button', { name: 'Explorer en visiteur' }));
      await waitFor(() => expect(router.state.location.pathname).toBe('/dashboard'));
    },
  );

  it('revient à l’entrée quand la session a expiré', async () => {
    replies['GET /api/v1/me'] = { status: 401, body: { message: 'Session expirée' } };
    const router = await open('/projects', 'member');
    await waitFor(() => expect(router.state.location.pathname).toBe('/login'));
  });
});

// @vitest-environment jsdom
import { QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { routes } from './App';
import { useKeptOffers } from './campus/kept';
import { queryClient } from './campus/queries';
import { useSession } from './campus/session';

/** Requêtes parties pendant le test, « GET /api/v1/health ». */
let requests: string[];
let replies: Record<string, { status?: number; body: unknown }>;

beforeEach(() => {
  requests = [];
  replies = { 'GET /api/v1/health': { body: { accounts: false } } };
  useKeptOffers.setState({ ids: [] });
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

/** La ligne d'une liste, retrouvée par son identifiant. */
const row = async (id: string) => {
  await waitFor(() => expect(document.getElementById(id)).toBeTruthy());
  return within(document.getElementById(id)!);
};

describe('mode visiteur', () => {
  it("n'envoie aucune requête pendant tout le parcours", async () => {
    const router = await open('/dashboard');
    expect(await screen.findByText('Projets qui cherchent du monde')).toBeTruthy();
    await router.navigate('/events');
    fireEvent.click((await row('atelier-git')).getByRole('button', { name: /^S’inscrire/ }));
    expect(await (await row('atelier-git')).findByText('Vous êtes inscrit')).toBeTruthy();

    await router.navigate('/projects/salles-libres');
    fireEvent.click(await screen.findByRole('button', { name: 'Postuler' }));
    fireEvent.change(await screen.findByLabelText('Message à Inès'), { target: { value: 'Je connais bien React.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Envoyer ma candidature' }));
    expect(await screen.findByRole('heading', { name: 'Candidature envoyée' })).toBeTruthy();

    await router.navigate('/projects/new');
    fireEvent.change(await screen.findByLabelText('Titre'), { target: { value: 'Horloge à marée' } });
    fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Affiche la marée du port voisin.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Publier le projet' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Horloge à marée' })).toBeTruthy();

    await router.navigate('/events/new');
    fireEvent.change(await screen.findByLabelText('Titre'), { target: { value: 'Marée basse' } });
    fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'On ramasse des coques.' } });
    fireEvent.change(screen.getByLabelText('Lieu'), { target: { value: 'La plage' } });
    fireEvent.change(screen.getByLabelText('Date'), { target: { value: '2099-06-01' } });
    fireEvent.click(screen.getByRole('button', { name: 'Publier l’événement' }));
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
    fireEvent.click((await row('cafe-stages')).getByRole('button', { name: /^S’inscrire/ }));
    await (await row('cafe-stages')).findByText('Vous êtes inscrit');
    await router.navigate('/dashboard');
    const followUp = within((await screen.findByRole('heading', { name: 'Mon suivi' })).closest('section')!);
    expect(await followUp.findByText('Café des stages')).toBeTruthy();

    await router.navigate('/events');
    fireEvent.click((await row('cafe-stages')).getByRole('button', { name: /^Annuler mon inscription/ }));
    await waitFor(async () => expect((await row('cafe-stages')).queryByText('Vous êtes inscrit')).toBeNull());
  });

  it('accepte une candidature à son projet', async () => {
    await open('/projects/donjon-bu');
    fireEvent.click(await screen.findByRole('button', { name: 'Accepter Nora' }));
    expect(await screen.findByText('1 place dans l’équipe')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Accepter Nora' })).toBeNull();
  });

  it('filtre les projets, et sait dire que rien ne correspond', async () => {
    const router = await open('/projects');
    await row('salles-libres');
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

  it('compte les places restantes d’un événement', async () => {
    await open('/events');
    expect((await row('atelier-git')).getByText('4 places restantes')).toBeTruthy();
    fireEvent.click((await row('atelier-git')).getByRole('button', { name: /^S’inscrire/ }));
    await (await row('atelier-git')).findByText('Vous êtes inscrit');
    fireEvent.click((await row('atelier-git')).getByRole('button', { name: /^Annuler/ }));
    expect(await (await row('atelier-git')).findByText('4 places restantes')).toBeTruthy();
  });

  it('filtre l’agenda, les stages et les fiches', async () => {
    const router = await open('/events?type=Atelier');
    await row('atelier-git');
    expect(document.querySelectorAll('.event')).toHaveLength(2);

    await router.navigate('/annonces');
    fireEvent.click(await screen.findByRole('radio', { name: 'Alternance' }));
    expect(document.querySelectorAll('.offer')).toHaveLength(2);
    fireEvent.change(screen.getByLabelText('Ville'), { target: { value: 'Lyon' } });
    fireEvent.click(screen.getByRole('button', { name: 'Effacer les filtres' }));
    expect(document.querySelectorAll('.offer')).toHaveLength(5);

    await router.navigate('/resources');
    fireEvent.change(await screen.findByRole('searchbox'), { target: { value: 'jointure' } });
    expect(await screen.findByRole('heading', { name: 'Les jointures SQL sans se tromper' })).toBeTruthy();
    await waitFor(() => expect(document.querySelectorAll('.sheet')).toHaveLength(1));
  });

  it('garde une offre, et la retrouve dans le suivi', async () => {
    const router = await open('/annonces');
    fireEvent.click(await screen.findByRole('button', { name: /^Garder l’offre : Interface web/ }));
    expect(screen.getByRole('button', { name: /^Offre gardée/ }).getAttribute('aria-pressed')).toBe('true');
    await router.navigate('/dashboard');
    expect(await screen.findByText(/offre gardée/)).toBeTruthy();
  });

  it('ouvre une adresse directe, une ancienne adresse, un projet inconnu', async () => {
    const router = await open('/internships');
    expect(await screen.findByRole('heading', { level: 1, name: 'Stages et alternances' })).toBeTruthy();
    expect(document.title).toBe('Stages et alternances, CampusConnect');
    await router.navigate('/projects/inconnu');
    expect(await screen.findByText('Ce projet n’existe plus', {}, { timeout: 4000 })).toBeTruthy();
    await router.navigate('/nulle-part');
    expect(await screen.findByRole('heading', { level: 1, name: 'Cette page n’existe pas' })).toBeTruthy();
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

  const ada = { id: 'u1', email: 'a@b.example', firstName: 'Ada', lastName: 'L', headline: '', bio: '', skills: [], createdAt: '' };
  const fill = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

  it('informe avant l’inscription, puis montre le code de secours avant d’entrer', async () => {
    replies['GET /api/v1/health'] = { body: { accounts: true } };
    replies['POST /api/v1/auth/register'] = { status: 201, body: { ...ada, recoveryCode: 'AAAAA-BBBBB' } };
    const router = await open('/login?nouveau', null);
    const info = await screen.findByRole('link', { name: 'Ce que le site enregistre' });
    expect(info.getAttribute('href')).toBe('/confidentialite');
    fill('Prénom', 'Ada');
    fill('Nom', 'L');
    fill('Adresse e-mail', 'a@b.example');
    fill('Mot de passe', 'un-long-secret');
    fireEvent.click(screen.getByRole('button', { name: 'Créer le compte' }));
    expect(await screen.findByText('AAAAA-BBBBB')).toBeTruthy();
    expect(router.state.location.pathname).toBe('/login');
    fireEvent.click(screen.getByRole('button', { name: 'J’ai noté le code' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/dashboard'));
    expect(useSession.getState().me).toEqual(ada);
  });

  it('remplace un mot de passe oublié, et dit quand le code est faux', async () => {
    replies['GET /api/v1/health'] = { body: { accounts: true } };
    replies['POST /api/v1/auth/reset'] = { status: 401, body: { message: 'Adresse ou code de secours incorrect.' } };
    await open('/login', null);
    fireEvent.click(await screen.findByRole('button', { name: 'Mot de passe oublié' }));
    fill('Adresse e-mail', 'a@b.example');
    fill('Code de secours', 'faux');
    fill('Nouveau mot de passe', 'un-autre-long-texte');
    fireEvent.click(screen.getByRole('button', { name: 'Changer le mot de passe' }));
    expect(await screen.findByText('Adresse ou code de secours incorrect.')).toBeTruthy();
    replies['POST /api/v1/auth/reset'] = { body: { ...ada, recoveryCode: 'CCCCC-DDDDD' } };
    fireEvent.click(screen.getByRole('button', { name: 'Changer le mot de passe' }));
    expect(await screen.findByText('CCCCC-DDDDD')).toBeTruthy();
  });

  it('remontre le code de secours dans le profil, contre le mot de passe', async () => {
    replies['GET /api/v1/me'] = { body: ada };
    replies['GET /api/v1/projects'] = { body: [] };
    replies['GET /api/v1/events'] = { body: [] };
    replies['POST /api/v1/me/recovery-code'] = { body: { recoveryCode: 'EEEEE-FFFFF' } };
    await open('/profile', 'member');
    fireEvent.click(await screen.findByRole('button', { name: 'Voir mon code de secours' }));
    fill('Votre mot de passe', 'un-long-secret');
    fireEvent.click(screen.getByRole('button', { name: 'Voir le code' }));
    expect(await screen.findByText('EEEEE-FFFFF')).toBeTruthy();
  });

  it('lit toutes les pages d’une longue liste de projets', async () => {
    const page = (from: number, count: number) =>
      Array.from({ length: count }, (_, i) => ({
        id: `p${from + i}`, title: `Projet ${from + i}`, description: '', category: 'Web', technologies: [], openPlaces: 1,
        done: false, createdAt: '2026-01-01T00:00:00Z', author: { id: 'u2', name: 'Bo' }, members: [], isMine: false,
        myApplication: null, applications: [],
      }));
    replies['GET /api/v1/me'] = { body: ada };
    replies['GET /api/v1/events'] = { body: [] };
    replies['GET /api/v1/projects'] = { body: page(0, 100) };
    replies['GET /api/v1/projects?after=p99'] = { body: page(100, 3) };
    await open('/projects', 'member');
    await row('p102');
    expect(document.querySelectorAll('.project')).toHaveLength(103);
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

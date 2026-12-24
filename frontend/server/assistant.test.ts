import { describe, expect, it, vi } from 'vitest';
import type { AssistantAnswer } from '../src/campus/assistant';
import { OFF_TOPIC } from './assistant';
import type { ChatMessage, Model, ToolCall } from './gemini';
import { geminiModel } from './gemini';
import { createAssistantHandler } from './handler';
import { CallLimiter } from './limits';

const call = (name: string, args: object): ToolCall => ({
  id: `appel-${name}`,
  type: 'function',
  function: { name, arguments: JSON.stringify(args) },
});

/** Modèle simulé : rejoue une liste de tours et garde ce qu'il a reçu. */
function scripted(...rounds: ToolCall[][]) {
  const seen: ChatMessage[][] = [];
  const model: Model = async (messages) => {
    seen.push([...messages]);
    return rounds[seen.length - 1] ?? [];
  };
  return { model, seen };
}

const post = (body: unknown, ip = '1.1.1.1') =>
  new Request('http://localhost/api/assistant', {
    method: 'POST',
    headers: { 'x-real-ip': ip },
    body: JSON.stringify(body),
  });

const answerOf = async (response: Response) => (await response.json()) as AssistantAnswer;

const question = { question: 'je connais React et je cherche un projet IA qui recrute' };

describe('assistant', () => {
  it('rend les fiches choisies avec le titre et le lien du catalogue', async () => {
    const { model, seen } = scripted(
      [call('chercher_projets', { mots: 'React IA', categorie: 'IA', recrute: true })],
      [
        call('repondre', {
          message: 'Un projet correspond.',
          fiches: [{ id: 'projet:correcteur-sql', raison: 'cherche une personne en React' }],
          hors_sujet: false,
        }),
      ],
    );
    const response = await createAssistantHandler({ model })(post(question));
    expect(response.status).toBe(200);
    expect(await answerOf(response)).toMatchObject({
      mode: 'modele',
      cards: [{ title: 'Correcteur SQL pour les TD', href: '/projects/correcteur-sql', type: 'projet' }],
    });
    // L'outil respecte ses filtres : ni projet complet, ni autre catégorie.
    const result = seen[1].at(-1)?.content ?? '';
    expect(result).toContain('projet:correcteur-sql');
    expect(result).not.toContain('projet:annales-cherchables');
    expect(result).not.toContain('projet:salles-libres');
  });

  it('écarte un identifiant inventé, et un vrai que les outils n’ont pas renvoyé', async () => {
    const { model } = scripted(
      [call('chercher_projets', { mots: 'jeu', categorie: 'Jeux' })],
      [
        call('repondre', {
          message: 'Voici.',
          fiches: [
            { id: 'projet:licorne', raison: 'inventé' },
            { id: 'evenement:jeu-48h', raison: 'jamais cherché' },
            { id: 'projet:donjon-bu', raison: 'trouvé' },
          ],
          hors_sujet: false,
        }),
      ],
    );
    const { cards } = await answerOf(await createAssistantHandler({ model })(post(question)));
    expect(cards.map((card) => card.id)).toEqual(['projet:donjon-bu']);
  });

  it('ne garde pas le texte du modèle si toutes ses fiches sont inventées', async () => {
    const { model } = scripted([
      call('repondre', {
        message: 'Le projet Licorne vous attend !',
        fiches: [{ id: 'projet:licorne', raison: 'inventé' }],
        hors_sujet: false,
      }),
    ]);
    const answer = await answerOf(await createAssistantHandler({ model })(post(question)));
    expect(answer.cards).toEqual([]);
    expect(answer.message).not.toContain('Licorne');
  });

  it('refuse une demande hors sujet avec un texte fixe', async () => {
    const { model } = scripted([
      call('repondre', { message: 'Faites fondre le beurre…', fiches: [], hors_sujet: true }),
    ]);
    const answer = await answerOf(await createAssistantHandler({ model })(post({ question: 'recette de crêpes' })));
    expect(answer).toEqual({ mode: 'modele', message: OFF_TOPIC, cards: [] });
  });

  it('ignore une réponse donnée avant de lire les résultats', async () => {
    const early = call('repondre', { message: '', fiches: [{ id: 'projet:donjon-bu', raison: '' }], hors_sujet: false });
    const { model, seen } = scripted([call('chercher_projets', { mots: 'jeu' }), early], [early]);
    const { cards } = await answerOf(await createAssistantHandler({ model })(post(question)));
    expect(seen).toHaveLength(2);
    expect(cards).toHaveLength(1);
  });

  it('sans clé, cherche par mots et le dit', async () => {
    expect(geminiModel({})).toBeNull();
    const answer = await answerOf(await createAssistantHandler({ model: null })(post({ question: 'atelier git' })));
    expect(answer.mode).toBe('mots');
    expect(answer.cards[0].id).toBe('evenement:atelier-git');
  });

  it('passe à la recherche par mots si le modèle échoue ou dépasse le délai', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const broken: Model = async () => {
      throw new Error('Gemini 503');
    };
    const slow: Model = (_messages, _tools, signal) =>
      new Promise((_resolve, reject) => signal.addEventListener('abort', () => reject(signal.reason as Error)));
    for (const model of [broken, slow]) {
      const response = await createAssistantHandler({ model, deadline: 30 })(post({ question: 'jointures SQL' }));
      const answer = await answerOf(response);
      expect(answer.mode).toBe('mots');
      expect(answer.cards[0].id).toBe('cours:jointures-sql');
    }
    log.mockRestore();
  });

  it('répond 429 au-delà de la limite d’une adresse, sans bloquer les autres', async () => {
    const done = [call('repondre', { message: '', fiches: [], hors_sujet: true })];
    const model: Model = async () => done;
    const handler = createAssistantHandler({ model, limiter: new CallLimiter(2, 100) });
    expect((await handler(post(question))).status).toBe(200);
    expect((await handler(post(question))).status).toBe(200);
    const refused = await handler(post(question));
    expect(refused.status).toBe(429);
    expect(Number(refused.headers.get('Retry-After'))).toBeGreaterThan(0);
    expect((await handler(post(question, '2.2.2.2'))).status).toBe(200);
  });

  it.each([{}, { question: '' }, { question: 'a'.repeat(301) }, { question: 4 }])(
    'refuse une demande mal formée (%#)',
    async (body) => {
      const { model, seen } = scripted();
      expect((await createAssistantHandler({ model })(post(body))).status).toBe(400);
      expect(seen).toHaveLength(0);
    },
  );
});

describe('CallLimiter', () => {
  it('rouvre après une heure et tient un plafond quotidien', () => {
    let now = 0;
    const limiter = new CallLimiter(1, 2, () => now);
    expect(limiter.hit('a')).toBeNull();
    expect(limiter.hit('a')?.retryAfter).toBe(3600);
    now = 3_600_001;
    expect(limiter.hit('a')).toBeNull();
    expect(limiter.hit('b')?.message).toMatch(/journée/);
  });
});

/** Contrat entre le navigateur et la fonction /api/assistant. */
import { buildCatalog, searchByWords, type CatalogCard } from './catalog';

export const MAX_QUESTION = 300;

export type AssistantCard = Pick<CatalogCard, 'id' | 'type' | 'title' | 'detail' | 'href'> & { reason?: string };

export interface AssistantAnswer {
  /** « modele » : Gemini a choisi. « mots » : simple recherche par mots, annoncée comme telle. */
  mode: 'modele' | 'mots';
  message: string;
  cards: AssistantCard[];
}

export interface Turn {
  question: string;
  answer: string;
}

export const toAssistantCard = ({ id, type, title, detail, href }: CatalogCard, reason?: string): AssistantCard => ({
  id,
  type,
  title,
  detail,
  href,
  reason,
});

export function answerByWords(question: string, catalog = buildCatalog()): AssistantAnswer {
  const cards = searchByWords(question, catalog).map((card) => toAssistantCard(card));
  return {
    mode: 'mots',
    message:
      cards.length > 0
        ? 'Voici les fiches qui partagent des mots avec votre demande.'
        : 'Aucune fiche ne contient ces mots. Essayez une technologie, une matière ou un type d’événement.',
    cards,
  };
}

/** Interroge le serveur ; en cas d'échec, cherche par mots dans le navigateur et le dit. */
export async function ask(question: string, history: Turn[]): Promise<AssistantAnswer & { notice?: string }> {
  let notice = 'L’assistant ne répond pas : voici une recherche par mots.';
  try {
    const response = await fetch('/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, history: history.slice(-3) }),
      signal: AbortSignal.timeout(25_000),
    });
    if (response.ok) {
      const answer = (await response.json()) as AssistantAnswer;
      return answer.mode === 'mots' ? { ...answer, notice } : answer;
    }
    if (response.status === 429) {
      const { message } = (await response.json()) as { message: string };
      notice = `${message} En attendant, voici une recherche par mots.`;
    }
  } catch {
    // Réseau coupé ou délai dépassé : le repli ci-dessous s'applique.
  }
  return { ...answerByWords(question), notice };
}

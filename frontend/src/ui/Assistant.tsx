import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { create } from 'zustand';
import { answerByWords, ask, MAX_QUESTION, type AssistantAnswer } from '../campus/assistant';
import { buildCatalog, type CardType } from '../campus/catalog';
import { useCampusSource, useSession } from '../campus/session';
import type { CampusSource } from '../campus/types';

interface Exchange {
  question: string;
  answer: (AssistantAnswer & { notice?: string }) | null;
}

interface AssistantState {
  isOpen: boolean;
  exchanges: Exchange[];
  open: () => void;
  close: () => void;
}

/** La conversation survit à la fermeture du panneau, pas au rechargement de la page. */
export const useAssistant = create<AssistantState>()((set) => ({
  isOpen: false,
  exchanges: [],
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));

useSession.subscribe((state, previous) => {
  if (state.mode !== previous.mode) useAssistant.setState({ exchanges: [], isOpen: false });
});

const TYPE: Record<CardType, string> = {
  projet: 'Projet',
  evenement: 'Agenda',
  cours: 'Cours',
  annonce: 'Offre',
};

const SUGGESTIONS = [
  'Un projet en Python où il reste une place',
  'De quoi réviser les jointures avant jeudi',
  'Une alternance où l’on fait des données',
];

function updateLast(answer: Exchange['answer']) {
  useAssistant.setState(({ exchanges }) => ({ exchanges: exchanges.map((e) => (e.answer ? e : { ...e, answer })) }));
}

/** Le modèle ne connaît que les fiches de démonstration : chez un membre, on cherche dans les vraies listes. */
async function searchCampus(source: CampusSource, question: string): Promise<AssistantAnswer> {
  try {
    const [projects, events] = await Promise.all([source.projects(), source.events()]);
    return answerByWords(question, buildCatalog(new Date(), { projects, events }));
  } catch (error) {
    return { mode: 'mots', message: (error as Error).message, cards: [] };
  }
}

export function Assistant() {
  const { exchanges, close } = useAssistant();
  const isMember = useSession((state) => state.mode === 'member');
  const source = useCampusSource();
  const [question, setQuestion] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const last = useRef<HTMLDivElement>(null);
  const isWaiting = exchanges.at(-1)?.answer === null;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    input.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      opener?.focus?.();
    };
  }, [close]);

  useEffect(() => {
    last.current?.scrollIntoView?.({ block: 'nearest' });
  }, [exchanges]);

  async function send(text: string) {
    const asked = text.trim();
    if (!asked || isWaiting) return;
    const history = exchanges.flatMap((e) => (e.answer ? [{ question: e.question, answer: e.answer.message }] : []));
    useAssistant.setState({ exchanges: [...exchanges, { question: asked, answer: null }] });
    setQuestion('');
    updateLast(isMember ? await searchCampus(source, asked) : await ask(asked, history));
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void send(question);
  };

  return (
    <aside className="finder" aria-label="Recherche">
      <div className="finder__head">
        <h2>Rechercher</h2>
        <button type="button" className="finder__close" aria-label="Fermer la recherche" onClick={close}>
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <form className="finder__form" onSubmit={onSubmit}>
        <input
          ref={input}
          aria-label="Votre demande"
          placeholder="Ex. un projet en Python avec une place"
          maxLength={MAX_QUESTION}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
        />
        <button type="submit" className="button" disabled={isWaiting || !question.trim()}>
          Chercher
        </button>
      </form>
      <div className="finder__log" aria-live="polite">
        {exchanges.length === 0 && (
          <>
            <p>Dans les projets, l’agenda, les cours et les offres. Vous pouvez écrire une phrase entière.</p>
            <ul className="finder__examples">
              {SUGGESTIONS.map((suggestion) => (
                <li key={suggestion}>
                  <button type="button" onClick={() => void send(suggestion)}>
                    {suggestion}
                  </button>
                </li>
              ))}
            </ul>
            {!isMember && (
              <p className="quiet">Votre demande est lue par Google Gemini. N’y mettez rien de personnel.</p>
            )}
          </>
        )}
        {exchanges.map(({ question: asked, answer }, index) => (
          <div key={index} className="finder__turn" ref={index === exchanges.length - 1 ? last : undefined}>
            <h3>{asked}</h3>
            {answer ? (
              <>
                {answer.notice && <p className="quiet">{answer.notice}</p>}
                <p>{answer.message}</p>
                <ul className="finder__found">
                  {answer.cards.map((card) => (
                    <li key={card.id}>
                      {/* Sur téléphone, le panneau couvre la page : on le ferme pour voir la fiche. */}
                      <Link to={card.href} onClick={() => window.matchMedia?.('(max-width: 899px)').matches && close()}>
                        {card.title}
                      </Link>
                      <p>
                        {TYPE[card.type]}, {card.detail}
                      </p>
                      {card.reason && <p>{card.reason}</p>}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="quiet" role="status">
                Recherche en cours…
              </p>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}

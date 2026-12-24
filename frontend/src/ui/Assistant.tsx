import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, X } from 'lucide-react';
import { create } from 'zustand';
import { answerByWords, ask, MAX_QUESTION, type AssistantAnswer } from '../campus/assistant';
import { buildCatalog, type CardType } from '../campus/catalog';
import { useCampusSource, useSession } from '../campus/session';
import { demoOffers } from '../campus/demo';
import type { CampusSource } from '../campus/types';
import { Art } from './art/Art';
import { CompanySign } from './art/companies';
import { CourseDiagram } from './art/courses';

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

/** Vignette d'une fiche : le même dessin que sur son affiche. L'identifiant suit le type, « projet:velobus ». */
function Thumb({ card }: { card: { id: string; type: CardType } }) {
  const id = card.id.slice(card.id.indexOf(':') + 1);
  if (card.type === 'cours') return <CourseDiagram id={id} />;
  if (card.type === 'annonce') {
    return <CompanySign company={demoOffers().find((offer) => offer.id === id)?.company ?? ''} />;
  }
  return <Art id={id} />;
}

const TYPE: Record<CardType, string> = {
  projet: 'Projet',
  evenement: 'Agenda',
  cours: 'Cours',
  annonce: 'Annonce',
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
    <aside className="assistant" aria-label="Recherche">
      <div className="assistant__head">
        <h2 className="mid">Je cherche…</h2>
        <button type="button" className="iconbtn" aria-label="Fermer la recherche" onClick={close}>
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <div className="assistant__log" aria-live="polite">
        {exchanges.length === 0 && (
          <div>
            <p>Dites ce que vous voulez faire. La réponse, ce sont des affiches du panneau.</p>
            <div className="assistant__suggestions">
              {SUGGESTIONS.map((suggestion) => (
                <button key={suggestion} type="button" className="suggestion" onClick={() => void send(suggestion)}>
                  {suggestion}
                </button>
              ))}
            </div>
            {!isMember && (
              <p className="assistant__by" style={{ marginTop: 16 }}>
                Votre demande est lue par Google Gemini. N’y mettez rien de personnel.
              </p>
            )}
          </div>
        )}
        {exchanges.map(({ question: asked, answer }, index) => (
          <div key={index} className="assistant__turn" ref={index === exchanges.length - 1 ? last : undefined}>
            <p className="assistant__question">{asked}</p>
            {answer ? (
              <>
                {answer.notice && <p className="assistant__by">{answer.notice}</p>}
                <p>{answer.message}</p>
                {answer.cards.map((card) => (
                  <Link
                    key={card.id}
                    to={card.href}
                    className="found"
                    // Sur téléphone, le panneau couvre la page : on le ferme pour voir l'affiche.
                    onClick={() => window.matchMedia?.('(max-width: 899px)').matches && close()}
                  >
                    <span className="found__thumb" aria-hidden="true">
                      <Thumb card={card} />
                    </span>
                    <span className="found__text">
                      <span className="found__title">{card.title}</span>
                      <span className="small muted">
                        {TYPE[card.type]} : {card.detail}
                      </span>
                      {card.reason && <span className="small">{card.reason}</span>}
                    </span>
                  </Link>
                ))}
              </>
            ) : (
              <p className="muted" role="status">
                Je parcours le panneau…
              </p>
            )}
          </div>
        ))}
      </div>
      <form className="assistant__form" onSubmit={onSubmit}>
        <input
          ref={input}
          className="input"
          aria-label="Votre demande"
          placeholder="Un atelier sur Git"
          maxLength={MAX_QUESTION}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
        />
        <button type="submit" className="btn" aria-label="Chercher" disabled={isWaiting || !question.trim()}>
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      </form>
    </aside>
  );
}

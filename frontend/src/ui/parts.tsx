import { useEffect, useId, type ReactElement, type ReactNode } from 'react';
import { Search } from 'lucide-react';

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title === 'CampusConnect' ? title : `${title}, CampusConnect`;
  }, [title]);
}

export function PageHead({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  usePageTitle(title);
  return (
    <header className="page__head">
      <div>
        <h1 className="big">{title}</h1>
        {intro && <p className="page__intro">{intro}</p>}
      </div>
      {children}
    </header>
  );
}

/** Étiquette, aide et champ reliés ; `children` reçoit les attributs à poser sur le champ. */
export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: (attributes: { id: string; 'aria-describedby'?: string }) => ReactElement;
}) {
  const id = useId();
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      {children({ id, 'aria-describedby': hint ? `${id}-aide` : undefined })}
      {hint && (
        <p className="field__hint" id={`${id}-aide`}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function FormError({ error }: { error: Error | null }) {
  return error ? (
    <p className="error" role="alert">
      {error.message}
    </p>
  ) : null;
}

/** Contenu d'une requête : attente, panne avec relance, puis les données. */
export function Loaded<T>({
  query,
  children,
}: {
  query: { data: T | undefined; error: Error | null; refetch: () => unknown };
  children: (data: T) => ReactNode;
}) {
  if (query.data !== undefined) return <>{children(query.data)}</>;
  if (query.error) {
    return (
      <div className="empty" role="alert">
        <h2 className="mid">Impossible de lire le panneau</h2>
        <p>{query.error.message}</p>
        <button type="button" className="btn" onClick={() => query.refetch()}>
          Réessayer
        </button>
      </div>
    );
  }
  return (
    <p className="muted" role="status">
      Chargement…
    </p>
  );
}

/** Pour les écrans refaits : attente avec la place réservée, panne avec relance, puis les données. */
export function QueryState<T>({
  query,
  children,
}: {
  query: { data: T | undefined; error: Error | null; refetch: () => unknown };
  children: (data: T) => ReactNode;
}) {
  if (query.data !== undefined) return <>{children(query.data)}</>;
  if (query.error) {
    return (
      <Notice title="Le serveur n’a pas répondu" alert>
        <p>{query.error.message}</p>
        <button type="button" className="button" onClick={() => query.refetch()}>
          Réessayer
        </button>
      </Notice>
    );
  }
  return (
    <div className="waiting" role="status">
      <span className="sr-only">Chargement…</span>
      {[0, 1, 2, 3].map((line) => (
        <span key={line} className="waiting__line" />
      ))}
    </div>
  );
}

export function Notice({ title, alert = false, children }: { title: string; alert?: boolean; children: ReactNode }) {
  return (
    <div className="notice" role={alert ? 'alert' : undefined}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function Empty({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="empty">
      <h2 className="mid">{title}</h2>
      {children}
    </div>
  );
}

interface FiltersProps<T extends string> {
  search: string;
  onSearch: (value: string) => void;
  searchLabel: string;
  choices: readonly T[];
  choice: T | null;
  onChoice: (value: T | null) => void;
  allLabel: string;
}

export function Filters<T extends string>(props: FiltersProps<T>) {
  const { search, onSearch, searchLabel, choices, choice, onChoice, allLabel } = props;
  return (
    <div className="filters" role="search">
      <div className="filters__search">
        <Search className="filters__icon" size={18} aria-hidden="true" />
        <input
          type="search"
          className="input filters__input"
          aria-label={searchLabel}
          placeholder={searchLabel}
          value={search}
          onChange={(event) => onSearch(event.target.value)}
        />
      </div>
      <div className="chips">
        {[null, ...choices].map((value) => (
          <button
            key={value ?? allLabel}
            type="button"
            className="chip"
            aria-pressed={choice === value}
            onClick={() => onChoice(value)}
          >
            {value ?? allLabel}
          </button>
        ))}
      </div>
    </div>
  );
}

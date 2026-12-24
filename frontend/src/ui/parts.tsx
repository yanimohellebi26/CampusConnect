import { useEffect, useId, type ReactElement, type ReactNode } from 'react';

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title === 'CampusConnect' ? title : `${title}, CampusConnect`;
  }, [title]);
}

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  usePageTitle(title);
  return (
    <header className="pagetitle">
      <h1>{title}</h1>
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

/** Contenu d'une requête : attente avec la place réservée, panne avec relance, puis les données. */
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
  return <Waiting />;
}

export function Waiting() {
  return (
    <div className="waiting" role="status">
      <span className="sr-only">Chargement…</span>
      {[0, 1, 2, 3].map((line) => (
        <span key={line} className="waiting__line" />
      ))}
    </div>
  );
}

export function Notice({
  title,
  level = 2,
  alert = false,
  children,
}: {
  title: string;
  /** 1 quand le message est tout ce que montre la page. */
  level?: 1 | 2;
  alert?: boolean;
  children: ReactNode;
}) {
  const Heading = level === 1 ? 'h1' : 'h2';
  return (
    <div className="notice" role={alert ? 'alert' : undefined}>
      <Heading>{title}</Heading>
      {children}
    </div>
  );
}

/** Une ligne telle qu'elle sortira dans la liste, pendant qu'on remplit le formulaire. Elle ne se clique pas. */
export function Preview({ children }: { children: ReactNode }) {
  return (
    <aside className="preview" aria-label="Aperçu">
      <h2>Aperçu dans la liste</h2>
      <ul ref={(list) => list?.setAttribute('inert', '')}>{children}</ul>
    </aside>
  );
}

/** Une adresse e-mail, coupée après l’arobase quand la place manque. */
export function Address({ value }: { value: string }) {
  const [name, ...domain] = value.split('@');
  return (
    <>
      {name}
      {domain.length > 0 && (
        <>
          @<wbr />
          {domain.join('@')}
        </>
      )}
    </>
  );
}

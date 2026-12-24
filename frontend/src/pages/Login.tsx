import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { accountApi } from '../campus/apiSource';
import { VISITOR } from '../campus/demo';
import { useSession } from '../campus/session';
import { Avatar } from '../ui/Avatar';
import { Field, FormError, usePageTitle } from '../ui/parts';
import { useAccountsOpen } from './Landing';

/** Retour à la page demandée, seulement si elle est sur ce site. */
const safePath = (path: string | null) => (path && /^\/(?![/\\])/.test(path) ? path : '/dashboard');

function AccountForm({ onDone }: { onDone: () => void }) {
  const openAccount = useSession((state) => state.openAccount);
  const [isNew, setIsNew] = useState(false);
  const enter = useMutation({
    mutationFn: (form: Record<string, string>) =>
      isNew
        ? accountApi.register({
            email: form.email,
            password: form.password,
            firstName: form.firstName,
            lastName: form.lastName,
          })
        : accountApi.login({ email: form.email, password: form.password }),
    onSuccess: (me) => {
      openAccount(me);
      onDone();
    },
  });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    enter.mutate(Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>);
  };

  return (
    <section className="sheet">
      <h2 className="mid">{isNew ? 'Créer un compte' : 'Se connecter'}</h2>
      <form className="form" onSubmit={onSubmit} style={{ marginTop: 18 }}>
        {isNew && (
          <div className="form__pair">
            <Field label="Prénom">
              {(field) => (
                <input {...field} className="input" name="firstName" required maxLength={50} autoComplete="given-name" />
              )}
            </Field>
            <Field label="Nom">
              {(field) => (
                <input {...field} className="input" name="lastName" required maxLength={50} autoComplete="family-name" />
              )}
            </Field>
          </div>
        )}
        <Field label="Adresse e-mail">
          {(field) => <input {...field} className="input" type="email" name="email" required autoComplete="email" />}
        </Field>
        <Field label="Mot de passe" hint={isNew ? 'De 10 à 72 caractères.' : undefined}>
          {(field) => (
            <input
              {...field}
              className="input"
              type="password"
              name="password"
              required
              minLength={isNew ? 10 : undefined}
              maxLength={72}
              autoComplete={isNew ? 'new-password' : 'current-password'}
            />
          )}
        </Field>
        <FormError error={enter.error} />
        <div className="row">
          <button type="submit" className="btn" disabled={enter.isPending}>
            {isNew ? 'Créer le compte' : 'Se connecter'}
          </button>
          <button
            type="button"
            className="link"
            onClick={() => {
              enter.reset();
              setIsNew(!isNew);
            }}
          >
            {isNew ? 'J’ai déjà un compte' : 'Créer un compte'}
          </button>
        </div>
      </form>
    </section>
  );
}

export function Login() {
  usePageTitle('Entrer');
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { mode, enterAsVisitor } = useSession();
  const accounts = useAccountsOpen();
  const next = safePath(params.get('suite'));

  if (mode === 'member' || mode === 'visitor') return <Navigate to={next} replace />;

  return (
    <div className="app">
      <main className={accounts.data ? 'page entry' : 'page entry entry--single'}>
        <Link className="wordmark entry__home" to="/">
          CampusConnect
        </Link>
        <h1 className="big">Entrer</h1>
        <div className="entry__ways">
          <section className="badge">
            <span className="badge__clip" aria-hidden="true" />
            <div className="badge__head">
              <Avatar person={{ id: VISITOR.id, name: 'Sophie Martin' }} size={112} />
              <h2 className="title title--wide">En visiteur</h2>
            </div>
            <p>
              Vous prenez le profil inventé de Sophie Martin et vous essayez tout : postuler, vous inscrire, écrire dans
              un salon. Vos changements restent dans votre navigateur.
            </p>
            <button
              type="button"
              className="btn btn--big"
              onClick={() => {
                enterAsVisitor();
                navigate(next, { replace: true });
              }}
            >
              Explorer en visiteur
            </button>
          </section>
          {accounts.isPending ? (
            <p className="entry__note" role="status">
              Je regarde si les comptes sont ouverts…
            </p>
          ) : accounts.data ? (
            <AccountForm onDone={() => navigate(next, { replace: true })} />
          ) : (
            <p className="entry__note">Les comptes ne sont pas ouverts sur cette version en ligne.</p>
          )}
        </div>
      </main>
    </div>
  );
}

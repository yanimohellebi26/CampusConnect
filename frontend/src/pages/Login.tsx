import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { accountApi } from '../campus/apiSource';
import { useSession } from '../campus/session';
import { LOGIN_PHOTO } from '../campus/visuals';
import { Field, FormError, usePageTitle } from '../ui/parts';
import { BarePage } from '../ui/Screens';
import { useAccountsOpen } from './Home';

/** Retour à la page demandée, seulement si elle est sur ce site. */
const safePath = (path: string | null) => (path && /^\/(?![/\\])/.test(path) ? path : '/dashboard');

function AccountForm({ startsNew, onDone }: { startsNew: boolean; onDone: () => void }) {
  const openAccount = useSession((state) => state.openAccount);
  const [isNew, setIsNew] = useState(startsNew);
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
    <section className="entry__way">
      <h2>{isNew ? 'Créer un compte' : 'Se connecter'}</h2>
      <form className="form" onSubmit={onSubmit}>
        {isNew && (
          <div className="form__pair">
            <Field label="Prénom">
              {(field) => (
                <input {...field} name="firstName" required maxLength={50} autoComplete="given-name" />
              )}
            </Field>
            <Field label="Nom">
              {(field) => (
                <input {...field} name="lastName" required maxLength={50} autoComplete="family-name" />
              )}
            </Field>
          </div>
        )}
        <Field label="Adresse e-mail">
          {(field) => <input {...field} type="email" name="email" required autoComplete="email" />}
        </Field>
        <Field label="Mot de passe" hint={isNew ? 'De 10 à 72 caractères.' : undefined}>
          {(field) => (
            <input
              {...field}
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
        <div className="form__end">
          <button type="submit" className="button" disabled={enter.isPending}>
            {isNew ? 'Créer le compte' : 'Se connecter'}
          </button>
          <button
            type="button"
            className="textbutton"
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
    <BarePage>
      <div className="entry">
        <div>
          <h1>Entrer</h1>
          <section className="entry__way">
            <h2>En visiteur</h2>
            <p>
              Vous prenez le profil fictif de Sophie Martin. Vous pouvez tout essayer, vos changements restent dans ce
              navigateur.
            </p>
            <button
              type="button"
              className="button"
              onClick={() => {
                enterAsVisitor();
                navigate(next, { replace: true });
              }}
            >
              Explorer en visiteur
            </button>
          </section>
          {accounts.isPending ? (
            <p className="quiet entry__way" role="status">
              Vérification des comptes…
            </p>
          ) : accounts.data ? (
            <AccountForm startsNew={params.has('nouveau')} onDone={() => navigate(next, { replace: true })} />
          ) : (
            <p className="quiet entry__way">Les comptes ne sont pas ouverts pour le moment.</p>
          )}
        </div>
        {LOGIN_PHOTO && <img className="entry__photo" src={LOGIN_PHOTO.src} alt={LOGIN_PHOTO.alt} width={900} height={1100} />}
      </div>
    </BarePage>
  );
}

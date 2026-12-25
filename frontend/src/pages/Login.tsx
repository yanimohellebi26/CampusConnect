import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { accountApi } from '../campus/apiSource';
import { useSession } from '../campus/session';
import type { Me } from '../campus/types';
import { LOGIN_PHOTO } from '../campus/visuals';
import { Field, FormError, usePageTitle } from '../ui/parts';
import { RecoveryCode } from '../ui/RecoveryCode';
import { BarePage } from '../ui/Screens';
import { useAccountsOpen } from './Home';

/** Retour à la page demandée, seulement si elle est sur ce site. */
const safePath = (path: string | null) => (path && /^\/(?![/\\])/.test(path) ? path : '/dashboard');

type Way = 'login' | 'new' | 'forgot';

const TITLE: Record<Way, string> = { login: 'Se connecter', new: 'Créer un compte', forgot: 'Mot de passe oublié' };
const SUBMIT: Record<Way, string> = { login: 'Se connecter', new: 'Créer le compte', forgot: 'Changer le mot de passe' };

function AccountForm({ startsNew, onDone }: { startsNew: boolean; onDone: () => void }) {
  const openAccount = useSession((state) => state.openAccount);
  const [way, setWay] = useState<Way>(startsNew ? 'new' : 'login');
  /** Compte ouvert, dont le code de secours reste à noter avant d'entrer. */
  const [opened, setOpened] = useState<{ me: Me; code: string } | null>(null);
  const isNew = way === 'new';
  const finish = (me: Me) => {
    openAccount(me);
    onDone();
  };
  const enter = useMutation({
    mutationFn: async ({ email, password, firstName, lastName, code }: Record<string, string>) => {
      if (way === 'login') return { me: await accountApi.login({ email, password }), code: null };
      const { recoveryCode, ...me } = await (way === 'new'
        ? accountApi.register({ email, password, firstName, lastName })
        : accountApi.reset({ email, password, code }));
      return { me, code: recoveryCode };
    },
    onSuccess: ({ me, code }) => (code ? setOpened({ me, code }) : finish(me)),
  });
  const change = (next: Way) => {
    enter.reset();
    setWay(next);
  };

  if (opened) {
    return (
      <section className="entry__way entry__way--done" role="status">
        <h2>{isNew ? 'Votre compte est créé' : 'Votre mot de passe est changé'}</h2>
        <p>
          Notez ce code de secours. Le site n’envoie pas d’e-mail : sans ce code, un mot de passe oublié ne se remplace
          pas. {!isNew && 'L’ancien code ne marche plus.'}
        </p>
        <div className="form">
          <RecoveryCode code={opened.code} />
          <div>
            <button type="button" className="button" onClick={() => finish(opened.me)}>
              J’ai noté le code
            </button>
          </div>
        </div>
      </section>
    );
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    enter.mutate(Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>);
  };

  return (
    <section className="entry__way">
      <h2>{TITLE[way]}</h2>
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
        {way === 'forgot' && (
          <Field label="Code de secours" hint="Celui que vous avez noté à la création du compte, ou depuis votre profil.">
            {(field) => (
              <input {...field} name="code" required maxLength={60} autoComplete="off" autoCapitalize="characters" spellCheck={false} />
            )}
          </Field>
        )}
        <Field
          key={way}
          label={way === 'forgot' ? 'Nouveau mot de passe' : 'Mot de passe'}
          hint={way === 'login' ? undefined : 'De 10 à 72 caractères.'}
        >
          {(field) => (
            <input
              {...field}
              type="password"
              name="password"
              required
              minLength={way === 'login' ? undefined : 10}
              maxLength={72}
              autoComplete={way === 'login' ? 'current-password' : 'new-password'}
            />
          )}
        </Field>
        {isNew && (
          <p className="quiet">
            Votre nom sera visible des autres membres, pas votre adresse. Tout s’efface avec le compte.{' '}
            <Link to="/confidentialite">Ce que le site enregistre</Link>
          </p>
        )}
        <FormError error={enter.error} />
        <div className="form__end">
          <button type="submit" className="button" disabled={enter.isPending}>
            {SUBMIT[way]}
          </button>
          {way === 'login' && (
            <button type="button" className="textbutton" onClick={() => change('forgot')}>
              Mot de passe oublié
            </button>
          )}
          <button type="button" className="textbutton" onClick={() => change(way === 'login' ? 'new' : 'login')}>
            {way === 'login' ? 'Créer un compte' : isNew ? 'J’ai déjà un compte' : 'Se connecter'}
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

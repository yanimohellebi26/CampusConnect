import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useProjects } from '../campus/queries';
import { useSession } from '../campus/session';
import type { Me, Project } from '../campus/types';
import { DEMO_PORTFOLIO } from '../data/demoPortfolio';
import type { PortfolioData, PortfolioEducation, PortfolioExperience, PortfolioProject } from '../types/portfolio';
import { useIsWide } from '../lib/useIsWide';
import { Field, PageTitle, QueryState } from '../ui/parts';
import { PORTFOLIO_THEMES } from './portfolioThemes';

type PersonalInfo = PortfolioData['personalInfo'];

const toList = (text: string) => [...new Set(text.split(',').map((item) => item.trim()).filter(Boolean))];

/** Le profil et les projets du campus remplissent la première version ; la suite s'écrit ici. */
function startingData(me: Me | null, projects: Project[], isMember: boolean): PortfolioData {
  if (!me || !isMember) return DEMO_PORTFOLIO;
  return {
    personalInfo: {
      name: `${me.firstName} ${me.lastName}`,
      title: me.headline,
      bio: me.bio,
      email: me.email,
      github: '',
      linkedin: '',
      website: '',
    },
    skills: me.skills,
    projects: projects
      .filter((project) => project.members.some((member) => member.id === me.id))
      .map(({ id, title, category, description, technologies }) => ({
        id,
        title,
        category,
        description: description.split('\n')[0],
        technologies,
      })),
    experiences: [],
    education: [],
  };
}

function TextInput({
  label,
  value,
  onChange,
  type = 'text',
  long = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  long?: boolean;
}) {
  return (
    <Field label={label}>
      {(field) =>
        long ? (
          <textarea
            {...field}
            rows={4}
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />
        ) : (
          <input
            {...field}
            type={type}
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />
        )
      }
    </Field>
  );
}

/** Garde le texte tel qu'il est tapé : relire la liste découpée effacerait la virgule en cours de saisie. */
function ListInput({
  label,
  items,
  onChange,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
}) {
  const [text, setText] = useState(items.join(', '));
  return (
    <TextInput
      label={`${label}, séparées par des virgules`}
      value={text}
      onChange={(value) => {
        setText(value);
        onChange(toList(value));
      }}
    />
  );
}

/** Une rubrique du formulaire : des fiches qu'on ajoute et qu'on retire. */
function Section<T>({
  title,
  items,
  blank,
  onChange,
  children,
}: {
  title: string;
  items: T[];
  blank: () => T;
  onChange: (items: T[]) => void;
  children: (item: T, update: (change: Partial<T>) => void) => ReactNode;
}) {
  return (
    <section className="studio__part">
      <div className="studio__head">
        <h2>{title}</h2>
        <button type="button" className="textbutton" onClick={() => onChange([...items, blank()])}>
          Ajouter
        </button>
      </div>
      {items.length === 0 && <p className="quiet">Vide : la rubrique n’apparaîtra pas dans la page.</p>}
      {items.map((item, index) => (
        <div key={(item as { id?: string }).id ?? index} className="studio__item">
          {children(item, (change) => onChange(items.map((other, i) => (i === index ? { ...other, ...change } : other))))}
          <button
            type="button"
            className="textbutton textbutton--alert"
            onClick={() => onChange(items.filter((_, i) => i !== index))}
          >
            Retirer
          </button>
        </div>
      ))}
    </section>
  );
}

function download(data: PortfolioData) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'portfolio.json';
  link.click();
  URL.revokeObjectURL(url);
}

/** Largeur à laquelle la page est dessinée avant d'être réduite, comme sur un vrai écran d'ordinateur. */
const PAGE_WIDTH = 1120;

function Frame({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    if (!frame.current || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([{ contentRect }]) =>
      // Sur téléphone, on montre la page telle qu'un téléphone l'affiche.
      setZoom(contentRect.width > 520 ? Math.min(1, contentRect.width / PAGE_WIDTH) : 1),
    );
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="studio__frame" ref={frame} data-testid="portfolio-preview" tabIndex={0} role="region" aria-label="Aperçu de la page">
      <div style={{ zoom }}>{children}</div>
    </div>
  );
}

export function PortfolioEditor({ initial }: { initial: PortfolioData }) {
  const [data, setData] = useState(initial);
  const [themeId, setThemeId] = useState('minimal');
  const [isPreview, setIsPreview] = useState(false);
  const { Theme } = PORTFOLIO_THEMES.find(({ id }) => id === themeId)!;
  const info = data.personalInfo;
  const setInfo = (change: Partial<PersonalInfo>) =>
    setData((current) => ({ ...current, personalInfo: { ...current.personalInfo, ...change } }));
  const newId = () => crypto.randomUUID();

  const isWide = useIsWide();
  const styles = (
    <div className="styles" role="group" aria-label="Style de la page">
      {PORTFOLIO_THEMES.map(({ id, name }) => (
        <button key={id} type="button" className="style" aria-pressed={id === themeId} onClick={() => setThemeId(id)}>
          {name}
        </button>
      ))}
    </div>
  );
  const page = (
    <Frame>
      <Theme data={data} />
    </Frame>
  );

  return (
    <div className="wrap">
      <Link className="backlink" to="/profile">
        <ArrowLeft size={18} aria-hidden="true" />
        Profil
      </Link>
      <PageTitle title="Votre portfolio">
        <div className="studio__tools">
          <button type="button" className="textbutton" onClick={() => download(data)}>
            Télécharger les données
          </button>
          <button type="button" className="button" onClick={() => setIsPreview(!isPreview)}>
            {isPreview ? 'Reprendre l’écriture' : 'Voir la page'}
          </button>
        </div>
      </PageTitle>
      <p className="quiet studio__intro">Rien n’est publié : la page reste dans votre navigateur.</p>
      {(isPreview || !isWide) && <div className="studio__styles">{styles}</div>}
      {isPreview ? (
        page
      ) : (
        <div className="studio">
          <div>
            <section className="studio__part form">
              <h2>Vous</h2>
              <TextInput label="Nom complet" value={info.name} onChange={(name) => setInfo({ name })} />
              <TextInput label="Ce que vous faites" value={info.title} onChange={(title) => setInfo({ title })} />
              <TextInput label="Présentation" long value={info.bio} onChange={(bio) => setInfo({ bio })} />
              <ListInput
                label="Compétences"
                items={data.skills}
                onChange={(skills) => setData((current) => ({ ...current, skills }))}
              />
              <TextInput label="E-mail" type="email" value={info.email} onChange={(email) => setInfo({ email })} />
              <div className="form__pair">
                <TextInput label="GitHub" value={info.github} onChange={(github) => setInfo({ github })} />
                <TextInput label="LinkedIn" value={info.linkedin} onChange={(linkedin) => setInfo({ linkedin })} />
              </div>
              <TextInput label="Site web" value={info.website} onChange={(website) => setInfo({ website })} />
            </section>
            <Section<PortfolioEducation>
              title="Formation"
              items={data.education}
              blank={() => ({ degree: '', school: '', period: '' })}
              onChange={(education) => setData((current) => ({ ...current, education }))}
            >
              {(item, update) => (
                <>
                  <TextInput label="Diplôme" value={item.degree} onChange={(degree) => update({ degree })} />
                  <div className="form__pair">
                    <TextInput label="École" value={item.school} onChange={(school) => update({ school })} />
                    <TextInput label="Période" value={item.period} onChange={(period) => update({ period })} />
                  </div>
                </>
              )}
            </Section>
            <Section<PortfolioProject>
              title="Projets"
              items={data.projects}
              blank={() => ({ id: newId(), title: '', description: '', technologies: [], link: '' })}
              onChange={(projects) => setData((current) => ({ ...current, projects }))}
            >
              {(item, update) => (
                <>
                  <TextInput label="Titre" value={item.title} onChange={(title) => update({ title })} />
                  <TextInput
                    label="Description"
                    long
                    value={item.description}
                    onChange={(description) => update({ description })}
                  />
                  <ListInput
                    label="Technologies"
                    items={item.technologies}
                    onChange={(technologies) => update({ technologies })}
                  />
                  <TextInput label="Lien" value={item.link ?? ''} onChange={(link) => update({ link })} />
                </>
              )}
            </Section>
            <Section<PortfolioExperience>
              title="Expériences"
              items={data.experiences}
              blank={() => ({ id: newId(), role: '', company: '', period: '', description: '' })}
              onChange={(experiences) => setData((current) => ({ ...current, experiences }))}
            >
              {(item, update) => (
                <>
                  <TextInput label="Poste" value={item.role} onChange={(role) => update({ role })} />
                  <div className="form__pair">
                    <TextInput label="Entreprise" value={item.company} onChange={(company) => update({ company })} />
                    <TextInput label="Période" value={item.period} onChange={(period) => update({ period })} />
                  </div>
                  <TextInput
                    label="Missions"
                    long
                    value={item.description}
                    onChange={(description) => update({ description })}
                  />
                </>
              )}
            </Section>
          </div>
          {isWide && (
            <div className="studio__view">
              {styles}
              {page}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function PortfolioGenerator() {
  const { me, mode } = useSession();
  const projects = useProjects();
  return projects.data ? (
      <PortfolioEditor initial={startingData(me, projects.data, mode === 'member')} />
    ) : (
      <div className="wrap">
        <QueryState query={projects}>{() => null}</QueryState>
      </div>
    );
}

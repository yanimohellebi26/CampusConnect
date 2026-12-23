import { useState } from 'react';
import { demoResources, type Resource } from '../campus/demo';
import { useSession } from '../campus/session';
import { since } from '../lib/format';
import { matchesSearch } from '../lib/search';
import { Empty, Filters, PageHead } from '../ui/parts';
import { Poster, type Paper } from '../ui/Poster';
import { Wall } from '../ui/Wall';

const YEARS = ['L2', 'L3', 'M1'] as const;
const PAPER: Record<Resource['kind'], Paper> = { Fiche: 'paper', Méthode: 'sky', Corrigé: 'rose' };

function Sheet({ resource }: { resource: Resource }) {
  return (
    <Poster id={resource.id} paper={PAPER[resource.kind]}>
      <p className="room">
        {resource.subject}, {resource.year}
      </p>
      <h2 className="poster__title poster__title--calm">{resource.title}</h2>
      <ul className="points">
        {resource.points.map((point) => (
          <li key={point} className="points__item">
            {point}
          </li>
        ))}
      </ul>
      <p className="poster__foot">
        <span>
          {resource.kind} de {resource.author}
        </span>
        <span>mise à jour {since(resource.updatedAt)}</span>
      </p>
    </Poster>
  );
}

export function Resources() {
  const isMember = useSession((state) => state.mode === 'member');
  const [search, setSearch] = useState('');
  const [year, setYear] = useState<(typeof YEARS)[number] | null>(null);
  const shown = demoResources().filter(
    (resource) =>
      (!year || resource.year === year) &&
      matchesSearch(search, [resource.title, resource.subject, resource.kind, ...resource.points]),
  );
  return (
    <>
      <PageHead
        title="Cours"
        intro={`Des fiches qui tiennent sur une page, celles qu’on relit devant la salle d’examen.${isMember ? ' Ce sont des exemples : le dépôt de fiches n’existe pas encore.' : ''}`}
      />
      <Filters
        search={search}
        onSearch={setSearch}
        searchLabel="Notion ou matière"
        choices={YEARS}
        choice={year}
        onChoice={setYear}
        allLabel="Toutes"
      />
      {shown.length > 0 ? (
        <Wall
          widths={[4, 5, 4]}
          items={shown.map((resource) => ({
            key: resource.id,
            weight: 2 + resource.points.join('').length / 120,
            node: <Sheet resource={resource} />,
          }))}
        />
      ) : (
        <Empty title={year && !search ? `Pas encore de fiche de ${year}` : 'Aucune fiche ne correspond'}>
          <p>Essayez une autre notion, ou revoyez toutes les fiches.</p>
          <button
            type="button"
            className="btn btn--plain"
            onClick={() => {
              setSearch('');
              setYear(null);
            }}
          >
            Tout revoir
          </button>
        </Empty>
      )}
    </>
  );
}

import { useState } from 'react';
import { demoResources } from '../campus/demo';
import { useSession } from '../campus/session';
import { matchesSearch } from '../lib/search';
import { Empty, Filters, PageHead } from '../ui/parts';
import { CourseSheet } from '../ui/posters';

const YEARS = ['L2', 'L3', 'M1'] as const;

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
        <div className="courses">
          {shown.map((resource) => (
            <CourseSheet key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <Empty title={year && !search ? `Pas encore de fiche de ${year}` : 'Aucune fiche ne correspond'}>
          <p>Essayez une autre notion, ou revoyez toutes les fiches.</p>
          <button
            type="button"
            className="btn"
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

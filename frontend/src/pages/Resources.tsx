import { demoResources, type Resource } from '../campus/demo';
import { useSession } from '../campus/session';
import { of, plural, since } from '../lib/format';
import { matchesSearch } from '../lib/search';
import { useUrlFilters } from '../lib/urlFilters';
import { Choices, FilterForm, SearchBox, SelectFilter } from '../ui/Filter';
import { Notice, PageTitle } from '../ui/parts';

const YEARS = ['L2', 'L3', 'M1'] as const;

function Sheet({ sheet }: { sheet: Resource }) {
  return (
    <li className="sheet" id={sheet.id}>
      <div>
        <h2>{sheet.title}</h2>
        <p>
          {sheet.subject}, {sheet.year}
        </p>
        <p>
          {sheet.kind} {of(sheet.author)}, {since(sheet.updatedAt)}
        </p>
      </div>
      <ul className="sheet__points">
        {sheet.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </li>
  );
}

export function Resources() {
  const isMember = useSession((state) => state.mode === 'member');
  const { get, set, clear } = useUrlFilters();
  const year = get('annee');
  const subject = get('matiere');
  const all = demoResources().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const pool = all.filter(
    (sheet) =>
      (!subject || sheet.subject === subject) &&
      matchesSearch(get('q'), [sheet.title, sheet.subject, sheet.kind, ...sheet.points]),
  );
  const shown = pool.filter((sheet) => !year || sheet.year === year);
  return (
    <div className="wrap">
      <PageTitle title="Fiches de cours" />
      <div className="results">
        <FilterForm>
          <SearchBox
            label="Rechercher une fiche"
            placeholder="Notion ou matière"
            value={get('q')}
            onChange={(value) => set('q', value)}
          />
          <Choices
            legend="Année"
            name="annee"
            all="Toutes"
            options={YEARS}
            value={year}
            onChange={(value) => set('annee', value)}
            count={(option) => pool.filter((sheet) => !option || sheet.year === option).length}
          />
          <SelectFilter
            label="Matière"
            all="Toutes les matières"
            options={[...new Set(all.map((sheet) => sheet.subject))].sort((a, b) => a.localeCompare(b, 'fr'))}
            value={subject}
            onChange={(value) => set('matiere', value)}
          />
        </FilterForm>
        <div>
          <div className="results__head">
            <p role="status">{plural(shown.length, 'fiche')}</p>
            {isMember && <p>Exemples : on ne peut pas encore déposer de fiche.</p>}
          </div>
          {shown.length > 0 ? (
            <ul className="sheets">
              {shown.map((sheet) => (
                <Sheet key={sheet.id} sheet={sheet} />
              ))}
            </ul>
          ) : (
            <Notice title="Aucune fiche ne correspond">
              <p>Essayez une autre notion, ou enlevez un filtre.</p>
              <button type="button" className="button button--quiet" onClick={clear}>
                Effacer les filtres
              </button>
            </Notice>
          )}
        </div>
      </div>
    </div>
  );
}

import { Fragment, useSyncExternalStore, type ReactNode } from 'react';

const WIDE = '(min-width: 1080px)';
const MEDIUM = '(min-width: 640px)';

function subscribe(onChange: () => void) {
  const queries = [WIDE, MEDIUM].map((query) => window.matchMedia?.(query));
  queries.forEach((query) => query?.addEventListener('change', onChange));
  return () => queries.forEach((query) => query?.removeEventListener('change', onChange));
}

const matches = (query: string) => window.matchMedia?.(query).matches ?? false;
const columnCount = () => (matches(WIDE) ? 3 : matches(MEDIUM) ? 2 : 1);

/** Assez de place pour deux panneaux de travail côte à côte. */
export const useIsWide = () => useSyncExternalStore(subscribe, () => matches(WIDE));

export interface WallItem {
  key: string;
  /** Encombrement approximatif : hauteur relevée à l'écran, multipliée par la largeur de la colonne. */
  weight: number;
  node: ReactNode;
}

/**
 * Accroche les affiches sur des colonnes de largeurs inégales, chacune sous la moins remplie.
 * Sur mobile, une seule colonne garde l'ordre des données.
 */
export function Wall({ items, widths = [5, 4, 4] }: { items: WallItem[]; widths?: number[] }) {
  const count = useSyncExternalStore(subscribe, columnCount);
  const columns = widths.slice(0, count).map((width) => ({ width, height: 0, items: [] as WallItem[] }));
  for (const item of items) {
    const column = columns.reduce((lowest, candidate) => (candidate.height < lowest.height ? candidate : lowest));
    column.items.push(item);
    column.height += item.weight / column.width;
  }
  return (
    <div
      className="wall"
      style={{ gridTemplateColumns: columns.map(({ width }) => `minmax(0, ${width}fr)`).join(' ') }}
    >
      {columns.map((column, index) => (
        <div key={index} className="wall__col">
          {column.items.map((item) => (
            <Fragment key={item.key}>{item.node}</Fragment>
          ))}
        </div>
      ))}
    </div>
  );
}

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** Offres gardées de côté : elles restent dans ce navigateur, dans les deux modes. */
export const useKeptOffers = create<{ ids: string[]; toggle: (id: string) => void }>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set(({ ids }) => ({ ids: ids.includes(id) ? ids.filter((kept) => kept !== id) : [...ids, id] })),
    }),
    { name: 'campus-languettes' },
  ),
);

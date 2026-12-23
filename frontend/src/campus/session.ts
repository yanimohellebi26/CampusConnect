import { create } from 'zustand';
import { accountApi, apiSource, setSessionLostHandler } from './apiSource';
import type { CampusSource, Me } from './types';
import { clearVisitorChanges, visitorProfile, visitorSource } from './visitorSource';

/** Qui était là à la dernière visite. Le vrai jeton est dans un cookie que ce code ne lit pas. */
const MODE_KEY = 'campus-session';

type Mode = 'loading' | 'anonymous' | 'visitor' | 'member';

interface Session {
  mode: Mode;
  me: Me | null;
  /** Reprend la session précédente. Un simple visiteur ne déclenche aucune requête. */
  restore: () => Promise<void>;
  enterAsVisitor: () => void;
  openAccount: (me: Me) => void;
  setMe: (me: Me) => void;
  leave: () => Promise<void>;
}

export const useSession = create<Session>()((set, get) => ({
  mode: 'loading',
  me: null,

  async restore() {
    const previous = localStorage.getItem(MODE_KEY);
    if (previous === 'visitor') return set({ mode: 'visitor', me: visitorProfile() });
    if (previous !== 'member') return set({ mode: 'anonymous', me: null });
    try {
      set({ mode: 'member', me: await accountApi.me() });
    } catch {
      set({ mode: 'anonymous', me: null });
    }
  },

  enterAsVisitor() {
    localStorage.setItem(MODE_KEY, 'visitor');
    set({ mode: 'visitor', me: visitorProfile() });
  },

  openAccount(me) {
    localStorage.setItem(MODE_KEY, 'member');
    set({ mode: 'member', me });
  },

  setMe: (me) => set({ me }),

  async leave() {
    if (get().mode === 'member') await accountApi.logout();
    else clearVisitorChanges();
    localStorage.removeItem(MODE_KEY);
    set({ mode: 'anonymous', me: null });
  },
}));

setSessionLostHandler(() => {
  if (useSession.getState().mode !== 'member') return;
  localStorage.removeItem(MODE_KEY);
  useSession.setState({ mode: 'anonymous', me: null });
});

export function useCampusSource(): CampusSource {
  return useSession((state) => state.mode) === 'member' ? apiSource : visitorSource;
}

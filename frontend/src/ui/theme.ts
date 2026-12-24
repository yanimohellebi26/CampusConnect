import { create } from 'zustand';

type Theme = 'dark' | 'light';
const KEY = 'campus-theme';

const apply = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
};

/** Bleu nuit par défaut ; le choix reste dans ce navigateur. */
export const useTheme = create<{ theme: Theme; toggle: () => void }>()((set, get) => {
  const theme: Theme = localStorage.getItem(KEY) === 'light' ? 'light' : 'dark';
  apply(theme);
  return {
    theme,
    toggle() {
      const next = get().theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(KEY, next);
      apply(next);
      set({ theme: next });
    },
  };
});

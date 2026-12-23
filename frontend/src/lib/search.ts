/** Minuscules sans accents : « Général » et « general » se correspondent. */
export const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

/** Vrai si chaque mot de la recherche apparaît dans l'un des textes. */
export function matchesSearch(query: string, texts: string[]): boolean {
  const haystack = normalize(texts.join(' '));
  return normalize(query)
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

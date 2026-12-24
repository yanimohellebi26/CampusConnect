import { useSearchParams } from 'react-router-dom';

/** Les filtres vivent dans l'adresse : le bouton Retour et un lien partagé les retrouvent. */
export function useUrlFilters() {
  const [params, setParams] = useSearchParams();
  const options = { replace: true, preventScrollReset: true };
  return {
    get: (name: string) => params.get(name) ?? '',
    set: (name: string, value: string | null) =>
      setParams((current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      }, options),
    clear: () => setParams({}, options),
  };
}

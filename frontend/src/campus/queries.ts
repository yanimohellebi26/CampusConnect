import { QueryClient, useMutation, useQuery } from '@tanstack/react-query';
import { useCampusSource, useSession } from './session';
import type { CampusSource } from './types';

export const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000, networkMode: 'always' }, mutations: { networkMode: 'always' } },
});

// Un compte ne doit jamais voir ce que le précédent avait chargé.
useSession.subscribe((state, previous) => {
  if (state.mode !== previous.mode || state.me?.id !== previous.me?.id) queryClient.clear();
});

const ROOM_REFRESH_MS = 5_000;

export function useProjects() {
  const source = useCampusSource();
  return useQuery({ queryKey: ['projects'], queryFn: () => source.projects() });
}

export function useProject(id: string) {
  const source = useCampusSource();
  return useQuery({ queryKey: ['projects', id], queryFn: () => source.project(id) });
}

export function useEvents() {
  const source = useCampusSource();
  return useQuery({ queryKey: ['events'], queryFn: () => source.events() });
}

export function useRooms() {
  const source = useCampusSource();
  return useQuery({ queryKey: ['rooms'], queryFn: () => source.rooms(), staleTime: Infinity });
}

export function useMessages(roomId: string) {
  const source = useCampusSource();
  const isMember = useSession((state) => state.mode === 'member');
  return useQuery({
    queryKey: ['messages', roomId],
    queryFn: () => source.messages(roomId),
    // Relit le salon tant que l'onglet est visible. Chez le visiteur, personne d'autre n'écrit.
    refetchInterval: isMember ? ROOM_REFRESH_MS : false,
  });
}

/** Action sur le campus, suivie d'une relecture des listes concernées. */
export function useAction<Input, Output>(
  keys: Array<'projects' | 'events' | 'messages'>,
  action: (source: CampusSource, input: Input) => Promise<Output>,
) {
  const source = useCampusSource();
  return useMutation({
    mutationFn: (input: Input) => action(source, input),
    onSettled: () => Promise.all(keys.map((key) => queryClient.invalidateQueries({ queryKey: [key] }))),
  });
}

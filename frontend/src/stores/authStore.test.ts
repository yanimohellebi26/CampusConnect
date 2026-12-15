import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../api/auth.api', () => ({
  authApi: {
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
    getCurrentUser: vi.fn(),
    isAuthenticated: vi.fn(() => false),
  },
}));

import { authApi } from '../api/auth.api';
import { SERVER_UNREACHABLE_MESSAGE, VISITOR_USER } from '../lib/visitor';
import { useAuthStore } from './authStore';

describe('mode visiteur', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.setState({ user: null, isAuthenticated: false, isVisitor: false, isLoading: false, error: null });
  });

  it('ouvre le compte de démonstration sans appeler le serveur', () => {
    useAuthStore.getState().enterVisitorMode();
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
    expect(state.isVisitor).toBe(true);
    expect(state.user).toEqual(VISITOR_USER);
    expect(authApi.login).not.toHaveBeenCalled();
  });

  it('garde le visiteur au rechargement, sans jeton', async () => {
    useAuthStore.getState().enterVisitorMode();
    await useAuthStore.getState().loadUser();
    expect(useAuthStore.getState().isVisitor).toBe(true);
    expect(authApi.getCurrentUser).not.toHaveBeenCalled();
  });

  it('quitte le mode visiteur sans requête de déconnexion', async () => {
    useAuthStore.getState().enterVisitorMode();
    await useAuthStore.getState().logout();
    const state = useAuthStore.getState();
    expect(state).toMatchObject({ user: null, isAuthenticated: false, isVisitor: false });
    expect(authApi.logout).not.toHaveBeenCalled();
  });

  it('propose le mode visiteur quand le serveur ne répond pas', async () => {
    vi.mocked(authApi.login).mockRejectedValueOnce({ code: 'NETWORK_ERROR', message: 'Erreur réseau.' });
    await expect(useAuthStore.getState().login('a@b.fr', 'secret')).rejects.toBeTruthy();
    expect(useAuthStore.getState().error).toBe(SERVER_UNREACHABLE_MESSAGE);
  });
});

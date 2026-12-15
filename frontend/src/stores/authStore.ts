/**
 * Store Authentification (Zustand)
 * Gestion de l'état utilisateur connecté
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authApi, User } from '../api/auth.api';
import { SERVER_UNREACHABLE_MESSAGE, VISITOR_USER } from '../lib/visitor';

interface AuthState {
  // État
  user: User | null;
  isAuthenticated: boolean;
  /** Compte de démonstration : aucune requête au serveur, rien n'est enregistré. */
  isVisitor: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: 'student' | 'teacher' | 'admin';
  }) => Promise<void>;
  logout: () => Promise<void>;
  enterVisitorMode: () => void;
  loadUser: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // État initial
      user: null,
      isAuthenticated: false,
      isVisitor: false,
      isLoading: false,
      error: null,

      // Login
      login: async (email, password) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await authApi.login({ email, password });
          
          set({
            user: response.user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error?.code === 'NETWORK_ERROR' ? SERVER_UNREACHABLE_MESSAGE : error.message || 'Erreur de connexion',
            isLoading: false,
          });
          throw error;
        }
      },

      // Register
      register: async (data) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await authApi.register(data);
          
          set({
            user: response.user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error?.code === 'NETWORK_ERROR' ? SERVER_UNREACHABLE_MESSAGE : error.message || 'Erreur d\'inscription',
            isLoading: false,
          });
          throw error;
        }
      },

      // Mode visiteur
      enterVisitorMode: () => {
        set({ user: VISITOR_USER, isAuthenticated: true, isVisitor: true, isLoading: false, error: null });
      },

      // Logout
      logout: async () => {
        if (get().isVisitor) {
          set({ user: null, isAuthenticated: false, isVisitor: false });
          return;
        }
        set({ isLoading: true });
        
        try {
          await authApi.logout();
        } finally {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },

      // Charger utilisateur (au démarrage)
      loadUser: async () => {
        if (get().isVisitor) {
          return;
        }
        if (!authApi.isAuthenticated()) {
          set({ isAuthenticated: false, user: null });
          return;
        }

        set({ isLoading: true });
        
        try {
          const user = await authApi.getCurrentUser();
          
          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          // Token invalide
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },

      // Clear error
      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isVisitor: state.isVisitor,
      }),
    }
  )
);

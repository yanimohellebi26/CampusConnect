/**
 * API Authentification
 * Endpoints: login, register, logout, refresh, SSO
 */

import { apiClient, ApiResponse } from '../lib/api-client';
import { config } from '../config/env';
import { mockAuthApi } from './auth.mock';

// Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'teacher' | 'admin';
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface User {
  id: string;
  email: string;
  role: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

// API Functions (avec fallback mock si backend indisponible)
const authApiReal = {
  /**
   * Connexion avec email/password
   */
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post<ApiResponse<AuthResponse>>(
      '/auth/login',
      credentials
    );
    
    // Stocker les tokens
    const { tokens } = response.data.data;
    localStorage.setItem('access_token', tokens.accessToken);
    localStorage.setItem('refresh_token', tokens.refreshToken);
    
    return response.data.data;
  },

  /**
   * Inscription
   */
  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await apiClient.post<ApiResponse<AuthResponse>>(
      '/auth/register',
      data
    );
    
    // Stocker les tokens
    const { tokens } = response.data.data;
    localStorage.setItem('access_token', tokens.accessToken);
    localStorage.setItem('refresh_token', tokens.refreshToken);
    
    return response.data.data;
  },

  /**
   * Déconnexion
   */
  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout');
    } finally {
      // Toujours nettoyer les tokens locaux
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
  },

  /**
   * Refresh token
   */
  refreshToken: async (): Promise<AuthTokens> => {
    const refreshToken = localStorage.getItem('refresh_token');
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await apiClient.post<ApiResponse<AuthTokens>>(
      '/auth/refresh',
      { refreshToken }
    );
    
    const tokens = response.data.data;
    localStorage.setItem('access_token', tokens.accessToken);
    localStorage.setItem('refresh_token', tokens.refreshToken);
    
    return tokens;
  },

  /**
   * Récupérer l'utilisateur connecté
   */
  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get<ApiResponse<User>>('/auth/me');
    return response.data.data;
  },

  /**
   * Initier connexion SSO universitaire
   */
  initiateSSOLogin: (): void => {
    window.location.href = `${apiClient.defaults.baseURL}/auth/sso/initiate`;
  },

  /**
   * Callback SSO (appelé après redirection)
   */
  handleSSOCallback: async (code: string, state: string): Promise<AuthResponse> => {
    const response = await apiClient.post<ApiResponse<AuthResponse>>(
      '/auth/sso/callback',
      { code, state }
    );
    
    const { tokens } = response.data.data;
    localStorage.setItem('access_token', tokens.accessToken);
    localStorage.setItem('refresh_token', tokens.refreshToken);
    
    return response.data.data;
  },

  /**
   * Vérifier si un token est valide
   */
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('access_token');
    return !!token;
  },
};

// Export authApi avec mode mock si activé
export const authApi = config.features.useMockAPI ? mockAuthApi : authApiReal;

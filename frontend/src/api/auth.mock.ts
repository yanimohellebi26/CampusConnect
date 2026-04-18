/**
 * Mode Mock pour tester sans backend
 * À utiliser en développement uniquement
 */

import { User, AuthResponse, AuthTokens } from '../api/auth.api';

// Utilisateur de test
const mockUser: User = {
  id: '1',
  email: 'sophie.martin@edu.fr',
  role: 'student',
  firstName: 'Sophie',
  lastName: 'Martin',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  createdAt: new Date().toISOString(),
};

const mockTokens: AuthTokens = {
  accessToken: 'mock_access_token_' + Date.now(),
  refreshToken: 'mock_refresh_token_' + Date.now(),
  expiresIn: 3600,
};

// Simuler un délai réseau
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockAuthApi = {
  /**
   * Mock login
   */
  login: async (credentials: { email: string; password: string }): Promise<AuthResponse> => {
    await delay(500); // Simuler latence réseau
    
    const { email, password } = credentials;
    
    // Simuler une erreur si credentials invalides
    if (!password || password.length < 4) {
      throw {
        message: 'Le mot de passe doit contenir au moins 4 caractères',
        code: 'INVALID_CREDENTIALS',
        statusCode: 401,
      };
    }

    // Stocker le token dans localStorage (pour isAuthenticated)
    localStorage.setItem('access_token', mockTokens.accessToken);
    localStorage.setItem('refresh_token', mockTokens.refreshToken);

    return {
      user: { ...mockUser, email },
      tokens: mockTokens,
    };
  },

  /**
   * Mock register
   */
  register: async (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: string;
  }): Promise<AuthResponse> => {
    await delay(800);

    // Stocker le token dans localStorage (pour isAuthenticated)
    localStorage.setItem('access_token', mockTokens.accessToken);
    localStorage.setItem('refresh_token', mockTokens.refreshToken);

    return {
      user: {
        ...mockUser,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role,
      },
      tokens: mockTokens,
    };
  },

  /**
   * Mock logout
   */
  logout: async (): Promise<void> => {
    await delay(300);
    
    // Supprimer les tokens du localStorage
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },

  /**
   * Mock refresh
   */
  refreshToken: async (): Promise<AuthTokens> => {
    await delay(400);
    return mockTokens;
  },

  /**
   * Mock get current user
   */
  getCurrentUser: async (): Promise<User> => {
    await delay(300);
    return mockUser;
  },

  /**
   * Mock SSO login
   */
  initiateSSOLogin: (): void => {
    console.log('🎭 Mode Mock - SSO simulation');
    alert('Mode Mock : SSO simulé. En mode réel, vous seriez redirigé vers le SSO universitaire.');
  },

  /**
   * Mock SSO callback
   */
  handleSSOCallback: async (code: string, state: string): Promise<AuthResponse> => {
    await delay(500);
    return {
      user: mockUser,
      tokens: mockTokens,
    };
  },

  /**
   * Mock isAuthenticated
   */
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('access_token');
    return !!token;
  },
};

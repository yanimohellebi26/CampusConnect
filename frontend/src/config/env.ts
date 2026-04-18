/**
 * Configuration des variables d'environnement
 * Campus Connect - Frontend
 */

export const config = {
  // API Backend
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
  
  // WebSocket
  wsUrl: import.meta.env.VITE_WS_URL || 'ws://localhost:3000',
  
  // Storage (S3)
  storageUrl: import.meta.env.VITE_STORAGE_URL || 'https://campus-connect-storage.s3.amazonaws.com',
  
  // SSO
  ssoProvider: import.meta.env.VITE_SSO_PROVIDER || 'university-sso',
  
  // Features flags
  features: {
    enableAI: import.meta.env.VITE_ENABLE_AI !== 'false',
    enableWebSocket: import.meta.env.VITE_ENABLE_WEBSOCKET !== 'false',
    enableSSO: import.meta.env.VITE_ENABLE_SSO !== 'false',
    useMockAPI: import.meta.env.VITE_USE_MOCK_API === 'true',
  },
  
  // Environnement
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
} as const;

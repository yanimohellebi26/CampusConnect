/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_WS_URL: string;
  readonly VITE_STORAGE_URL: string;
  readonly VITE_SSO_PROVIDER: string;
  readonly VITE_ENABLE_AI: string;
  readonly VITE_ENABLE_WEBSOCKET: string;
  readonly VITE_ENABLE_SSO: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

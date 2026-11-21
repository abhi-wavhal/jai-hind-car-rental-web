/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_BASE_URL?: string;
  readonly VITE_PUBLIC_PHONE?: string;
  readonly VITE_PUBLIC_WHATSAPP?: string;
  readonly VITE_PUBLIC_EMAIL?: string;
  readonly VITE_PUBLIC_CITY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}


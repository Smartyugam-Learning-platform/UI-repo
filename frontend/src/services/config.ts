/// <reference types="vite/client" />

// Vite exposes these values to the browser. Never put secrets here.
export const serviceConfig = {
  apiBaseUrl:
    import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "") || undefined,
  googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim(),
} as const;

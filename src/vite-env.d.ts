/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_YOUCAM_LIVE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

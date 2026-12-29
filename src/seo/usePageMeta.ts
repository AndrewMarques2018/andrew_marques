import { useEffect } from 'react';
import type { PageMeta } from './meta';

// O HTML de cada página já sai pronto da compilação (scripts/prerender.mjs).
// Este hook só mantém o título certo ao navegar sem recarregar.
export const usePageMeta = ({ title }: PageMeta) => {
  useEffect(() => {
    document.title = title;
  }, [title]);
};

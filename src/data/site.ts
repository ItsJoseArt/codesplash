/** Metadatos globales del sitio usados por layouts y SEO. */
export const site = {
  name: 'CodeSplash',
  tagline: 'Tecnología clara y herramientas útiles',
  description:
    'CodeSplash: artículos de tecnología y programación en español y herramientas digitales gratuitas que funcionan 100 % en tu navegador.',
  locale: 'es_ES',
  lang: 'es',
  /** Creador y responsable del sitio (aviso legal). */
  author: 'Jose Miguel Galeano',
  /** Pendiente: se creará un Gmail dedicado. Mientras sea null, solo se muestra el formulario. */
  contactEmail: null as string | null,
} as const;

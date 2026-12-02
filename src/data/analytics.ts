/**
 * Analítica web respetuosa con la privacidad (RNF-14), configurada solo con
 * variables de entorno. Sin variables no se carga ningún script.
 * Todos los proveedores admitidos funcionan sin cookies ni datos personales.
 */
import { PUBLIC_ANALYTICS_ID, PUBLIC_ANALYTICS_PROVIDER, PUBLIC_ANALYTICS_SRC } from 'astro:env/client';

export type AnalyticsProvider = NonNullable<typeof PUBLIC_ANALYTICS_PROVIDER>;

export interface AnalyticsConfig {
  provider: AnalyticsProvider;
  /** Nombre del servicio, mostrado en la política de privacidad. */
  label: string;
  id: string;
  src?: string;
}

export const analyticsLabels: Record<AnalyticsProvider, string> = {
  cloudflare: 'Cloudflare Web Analytics',
  plausible: 'Plausible Analytics',
  umami: 'Umami',
  goatcounter: 'GoatCounter',
};

const id = PUBLIC_ANALYTICS_ID?.trim();

/** Configuración activa o null si la analítica está desactivada. */
export const analytics: AnalyticsConfig | null =
  PUBLIC_ANALYTICS_PROVIDER && id
    ? {
        provider: PUBLIC_ANALYTICS_PROVIDER,
        label: analyticsLabels[PUBLIC_ANALYTICS_PROVIDER],
        id,
        src: PUBLIC_ANALYTICS_SRC?.trim() || undefined,
      }
    : null;

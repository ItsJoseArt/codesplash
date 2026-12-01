const dateFormatter = new Intl.DateTimeFormat('es', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "12 de marzo de 2026" */
export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

/** Valor para el atributo datetime de <time>: "2026-03-12" */
export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Palabras por minuto de referencia para lectura técnica en español. */
const WORDS_PER_MINUTE = 200;

/** Minutos estimados de lectura a partir del Markdown en bruto (mínimo 1). */
export function readingTime(markdown: string | undefined): number {
  if (!markdown) return 1;
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ') // los bloques de código se leen en diagonal
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`[\]()!-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

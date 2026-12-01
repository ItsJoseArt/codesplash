/**
 * Lógica pura del Generador de Contraseñas Seguras (RF-22 a RF-25).
 * Sin dependencias de React ni del DOM: solo la Web Crypto API (`crypto.getRandomValues`).
 */

export const MIN_LENGTH = 8;
export const MAX_LENGTH = 64;
export const DEFAULT_LENGTH = 16;

export type CharsetKey = 'upper' | 'lower' | 'digits' | 'symbols';

export interface GeneratorOptions {
  length: number;
  charsets: Record<CharsetKey, boolean>;
  excludeAmbiguous: boolean;
}

export const CHARSETS: Record<CharsetKey, string> = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  digits: '0123456789',
  // Sin comillas, barra invertida ni espacios para evitar problemas al pegarla en formularios o terminales.
  symbols: '!@#$%^&*()-_=+[]{};:,.<>?/~',
};

/** Caracteres fáciles de confundir visualmente (RF-23). */
export const AMBIGUOUS = '0O1lI';

export const DEFAULT_OPTIONS: GeneratorOptions = {
  length: DEFAULT_LENGTH,
  charsets: { upper: true, lower: true, digits: true, symbols: true },
  excludeAmbiguous: false,
};

export function clampLength(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_LENGTH;
  return Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, Math.round(value)));
}

/** Conjuntos activos ya filtrados (sin ambiguos si corresponde). */
export function getActiveSets(options: GeneratorOptions): string[] {
  return (Object.keys(CHARSETS) as CharsetKey[])
    .filter((key) => options.charsets[key])
    .map((key) =>
      options.excludeAmbiguous
        ? [...CHARSETS[key]].filter((char) => !AMBIGUOUS.includes(char)).join('')
        : CHARSETS[key],
    )
    .filter((set) => set.length > 0);
}

/**
 * Entero aleatorio uniforme en [0, max) con muestreo por rechazo,
 * para evitar el sesgo del operador módulo.
 */
export function secureRandomInt(max: number): number {
  if (!Number.isInteger(max) || max <= 0 || max > 2 ** 32) {
    throw new RangeError(`max fuera de rango: ${max}`);
  }
  const limit = 2 ** 32 - (2 ** 32 % max);
  const buffer = new Uint32Array(1);
  let value: number;
  do {
    crypto.getRandomValues(buffer);
    value = buffer[0]!;
  } while (value >= limit);
  return value % max;
}

function pick(set: string): string {
  return set[secureRandomInt(set.length)]!;
}

/** Barajado Fisher-Yates con aleatoriedad criptográfica. */
function shuffle(chars: string[]): string[] {
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [chars[i], chars[j]] = [chars[j]!, chars[i]!];
  }
  return chars;
}

/**
 * Genera la contraseña garantizando al menos un carácter de cada conjunto activo,
 * así nunca se obtiene, por ejemplo, una contraseña "con números" que no tenga ninguno.
 */
export function generatePassword(options: GeneratorOptions): string {
  const sets = getActiveSets(options);
  if (sets.length === 0) {
    throw new Error('Selecciona al menos un tipo de carácter.');
  }

  const length = clampLength(options.length);
  const pool = sets.join('');
  const chars = sets.map(pick);

  while (chars.length < length) {
    chars.push(pick(pool));
  }

  return shuffle(chars).join('');
}

export type StrengthLevel = 'weak' | 'medium' | 'strong' | 'very-strong';

export interface Strength {
  level: StrengthLevel;
  label: string;
  /** Entropía estimada en bits: longitud × log2(tamaño del alfabeto). */
  bits: number;
  /** Segmentos del medidor (1 a 4). */
  score: 1 | 2 | 3 | 4;
}

/**
 * Fortaleza a partir de la entropía de la configuración (RF-25).
 * Umbrales: < 45 bits débil, < 70 media, < 100 fuerte, ≥ 100 muy fuerte.
 */
export function estimateStrength(options: GeneratorOptions): Strength {
  const poolSize = getActiveSets(options).join('').length;
  const bits = poolSize > 0 ? clampLength(options.length) * Math.log2(poolSize) : 0;

  if (bits < 45) return { level: 'weak', label: 'Débil', bits, score: 1 };
  if (bits < 70) return { level: 'medium', label: 'Media', bits, score: 2 };
  if (bits < 100) return { level: 'strong', label: 'Fuerte', bits, score: 3 };
  return { level: 'very-strong', label: 'Muy fuerte', bits, score: 4 };
}

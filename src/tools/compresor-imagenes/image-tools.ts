/**
 * Lógica pura del Compresor y Redimensionador de Imágenes (RF-17 a RF-21).
 * Sin DOM: detección de formato, cálculo de dimensiones y utilidades de presentación.
 * El trabajo con canvas vive en image-processing.ts.
 */

export type ImageFormat = 'jpeg' | 'png' | 'webp';
export type OutputFormat = 'original' | ImageFormat;

/** Límite recomendado para no agotar la memoria del navegador (RF-17). */
export const MAX_FILE_BYTES = 20 * 1024 * 1024;

/**
 * Límites seguros de canvas. Safari en iOS no permite superar ~16,7 millones de píxeles
 * y la mayoría de navegadores limita cada lado a 16 384 px.
 */
export const MAX_SIDE = 16_384;
export const MAX_PIXELS = 16_777_216;

export const MIN_QUALITY = 10;
export const MAX_QUALITY = 100;
export const DEFAULT_QUALITY = 80;

export const FORMAT_INFO: Record<ImageFormat, { label: string; mime: string; extension: string; lossy: boolean; alpha: boolean }> = {
  jpeg: { label: 'JPG', mime: 'image/jpeg', extension: 'jpg', lossy: true, alpha: false },
  png: { label: 'PNG', mime: 'image/png', extension: 'png', lossy: false, alpha: true },
  webp: { label: 'WebP', mime: 'image/webp', extension: 'webp', lossy: true, alpha: true },
};

export type DetectResult = { ok: true; format: ImageFormat } | { ok: false; message: string };

function startsWith(bytes: Uint8Array, signature: number[], offset = 0): boolean {
  return signature.every((byte, i) => bytes[offset + i] === byte);
}

function ascii(bytes: Uint8Array, offset: number, length: number): string {
  return String.fromCharCode(...bytes.subarray(offset, offset + length));
}

/**
 * Detecta el formato real por la firma del archivo (primeros bytes),
 * no por la extensión, para dar mensajes útiles ante archivos renombrados o no soportados.
 */
export function detectFormat(bytes: Uint8Array, fileName = ''): DetectResult {
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return { ok: true, format: 'jpeg' };
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return { ok: true, format: 'png' };
  if (ascii(bytes, 0, 4) === 'RIFF' && ascii(bytes, 8, 4) === 'WEBP') return { ok: true, format: 'webp' };

  const brand = ascii(bytes, 4, 8);
  if (/^ftyp(heic|heix|hevc|mif1|msf1)/.test(brand) || /\.(heic|heif)$/i.test(fileName)) {
    return {
      ok: false,
      message:
        'Las fotos HEIC/HEIF (formato habitual del iPhone) no son compatibles. En el iPhone, ve a Ajustes › Cámara › Formatos y elige «Más compatible», o exporta la foto como JPG.',
    };
  }
  if (brand.startsWith('ftypavif')) {
    return { ok: false, message: 'El formato AVIF todavía no es compatible. Usa una imagen JPG, PNG o WebP.' };
  }
  if (ascii(bytes, 0, 3) === 'GIF') {
    return { ok: false, message: 'Los GIF no son compatibles. Usa una imagen JPG, PNG o WebP.' };
  }
  if (bytes.length === 0) {
    return { ok: false, message: 'El archivo está vacío.' };
  }
  return { ok: false, message: 'Formato no soportado. Usa una imagen JPG, PNG o WebP.' };
}

export function resolveFormat(output: OutputFormat, original: ImageFormat): ImageFormat {
  return output === 'original' ? original : output;
}

export function clampQuality(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_QUALITY;
  return Math.min(MAX_QUALITY, Math.max(MIN_QUALITY, Math.round(value)));
}

export interface Dimensions {
  width: number;
  height: number;
}

/** Ajusta un lado manteniendo la proporción del original. */
export function scaleFromWidth(original: Dimensions, width: number): Dimensions {
  const w = Math.max(1, Math.round(width));
  return { width: w, height: Math.max(1, Math.round((w * original.height) / original.width)) };
}

export function scaleFromHeight(original: Dimensions, height: number): Dimensions {
  const h = Math.max(1, Math.round(height));
  return { width: Math.max(1, Math.round((h * original.width) / original.height)), height: h };
}

export function scaleByPercent(original: Dimensions, percent: number): Dimensions {
  return scaleFromWidth(original, (original.width * percent) / 100);
}

/** Comprueba que las dimensiones de salida estén dentro de los límites del navegador. */
export function validateDimensions({ width, height }: Dimensions): string | null {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) {
    return 'El ancho y el alto deben ser números enteros mayores que 0.';
  }
  if (width > MAX_SIDE || height > MAX_SIDE) {
    return `Cada lado puede medir como máximo ${MAX_SIDE.toLocaleString('es')} px.`;
  }
  if (width * height > MAX_PIXELS) {
    return 'La imagen resultante es demasiado grande para procesarla en el navegador. Reduce sus dimensiones.';
  }
  return null;
}

/** Dimensiones que caben en los límites seguros, manteniendo la proporción. */
export function fitWithinLimits(original: Dimensions): Dimensions {
  let { width, height } = original;
  const sideScale = Math.min(1, MAX_SIDE / Math.max(width, height));
  const areaScale = Math.min(1, Math.sqrt(MAX_PIXELS / (width * height)));
  const scale = Math.min(sideScale, areaScale);
  if (scale < 1) {
    width = Math.max(1, Math.floor(width * scale));
    height = Math.max(1, Math.floor(height * scale));
  }
  return { width, height };
}

/** Porcentaje de ahorro (negativo si el resultado pesa más). */
export function savingsPercent(originalBytes: number, resultBytes: number): number {
  if (originalBytes <= 0) return 0;
  return Math.round((1 - resultBytes / originalBytes) * 1000) / 10;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toLocaleString('es', { maximumFractionDigits: 1 })} KB`;
  return `${(bytes / 1024 / 1024).toLocaleString('es', { maximumFractionDigits: 2 })} MB`;
}

/** "foto vacaciones.PNG" + webp → "foto-vacaciones-optimizada.webp" */
export function outputFileName(originalName: string, format: ImageFormat): string {
  const base =
    originalName
      .replace(/\.[^.]+$/, '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^\w-]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase() || 'imagen';
  return `${base}-optimizada.${FORMAT_INFO[format].extension}`;
}

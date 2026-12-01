/**
 * Procesamiento de imágenes en el navegador con canvas (RF-18 a RF-20).
 * Nada sale del equipo: se decodifica, redimensiona y codifica localmente.
 */
import { FORMAT_INFO, type Dimensions, type ImageFormat } from './image-tools';

type AnyCanvas = OffscreenCanvas | HTMLCanvasElement;
type AnyContext = OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D;

export interface EncodeOptions extends Dimensions {
  format: ImageFormat;
  /** Calidad 10–100 (se ignora en PNG, que es sin pérdida). */
  quality: number;
}

export interface EncodeResult {
  blob: Blob;
  /** Formato realmente producido: puede diferir si el navegador no sabe codificar el pedido. */
  format: ImageFormat;
}

export class ImageProcessingError extends Error {}

/** Decodifica el archivo aplicando la orientación EXIF (fotos de móvil giradas). */
export async function decodeImage(file: Blob): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new ImageProcessingError('No se pudo leer la imagen. Es posible que el archivo esté dañado o incompleto.');
  }
}

function createCanvas(width: number, height: number): AnyCanvas {
  if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(width, height);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function getContext(canvas: AnyCanvas): AnyContext {
  const ctx = canvas.getContext('2d') as AnyContext | null;
  if (!ctx) throw new ImageProcessingError('Tu navegador no permite procesar imágenes (canvas no disponible).');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  return ctx;
}

/** Libera la memoria de un canvas intermedio (importante en móviles). */
function release(canvas: AnyCanvas): void {
  canvas.width = 0;
  canvas.height = 0;
}

/**
 * Reduce por mitades hasta acercarse al tamaño final: un único salto grande
 * (p. ej. 6000 px → 600 px) produce bordes dentados incluso con suavizado alto.
 */
function resize(source: CanvasImageSource & { width: number; height: number }, target: Dimensions): AnyCanvas {
  let current: CanvasImageSource = source;
  let width = source.width;
  let height = source.height;
  const intermediates: AnyCanvas[] = [];

  while (width / 2 >= target.width && height / 2 >= target.height) {
    width = Math.round(width / 2);
    height = Math.round(height / 2);
    const step = createCanvas(width, height);
    getContext(step).drawImage(current, 0, 0, width, height);
    intermediates.push(step);
    current = step;
  }

  const output = createCanvas(target.width, target.height);
  getContext(output).drawImage(current, 0, 0, target.width, target.height);
  intermediates.forEach(release);
  return output;
}

async function canvasToBlob(canvas: AnyCanvas, mime: string, quality?: number): Promise<Blob> {
  if ('convertToBlob' in canvas) {
    return canvas.convertToBlob({ type: mime, quality });
  }
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new ImageProcessingError('No se pudo generar la imagen.'))),
      mime,
      quality,
    );
  });
}

function formatFromMime(mime: string): ImageFormat | null {
  const entry = (Object.entries(FORMAT_INFO) as [ImageFormat, (typeof FORMAT_INFO)[ImageFormat]][]).find(
    ([, info]) => info.mime === mime,
  );
  return entry ? entry[0] : null;
}

export async function encodeImage(source: ImageBitmap, options: EncodeOptions): Promise<EncodeResult> {
  const info = FORMAT_INFO[options.format];
  const resized = resize(source, options);

  let canvas = resized;
  // JPG no admite transparencia: sin fondo, las zonas transparentes saldrían negras.
  if (!info.alpha) {
    canvas = createCanvas(options.width, options.height);
    const ctx = getContext(canvas);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, options.width, options.height);
    ctx.drawImage(resized, 0, 0);
    release(resized);
  }

  try {
    const blob = await canvasToBlob(canvas, info.mime, info.lossy ? options.quality / 100 : undefined);
    // Algunos navegadores (p. ej. Safari antiguo con WebP) devuelven PNG en silencio.
    const produced = formatFromMime(blob.type) ?? options.format;
    return { blob, format: produced };
  } catch (error) {
    if (error instanceof ImageProcessingError) throw error;
    throw new ImageProcessingError(
      'No se pudo generar la imagen. Si es muy grande, prueba a reducir sus dimensiones.',
    );
  } finally {
    release(canvas);
  }
}

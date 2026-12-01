/**
 * Isla React del Compresor y Redimensionador de Imágenes (RF-17 a RF-21, HU-02).
 * La imagen se procesa íntegramente en el navegador: nunca se sube a ningún servidor.
 */
import { useEffect, useId, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { ImageProcessingError, decodeImage, encodeImage } from './image-processing';
import {
  DEFAULT_QUALITY,
  FORMAT_INFO,
  MAX_FILE_BYTES,
  MAX_QUALITY,
  MIN_QUALITY,
  detectFormat,
  fitWithinLimits,
  formatBytes,
  outputFileName,
  resolveFormat,
  savingsPercent,
  scaleByPercent,
  scaleFromHeight,
  scaleFromWidth,
  validateDimensions,
  type Dimensions,
  type ImageFormat,
  type OutputFormat,
} from './image-tools';

interface Source {
  file: File;
  bitmap: ImageBitmap;
  format: ImageFormat;
  dims: Dimensions;
  url: string;
}

interface Result {
  blob: Blob;
  url: string;
  format: ImageFormat;
  requested: ImageFormat;
  dims: Dimensions;
}

const OUTPUT_OPTIONS: OutputFormat[] = ['original', 'webp', 'jpeg', 'png'];
const PERCENT_PRESETS = [100, 75, 50, 25];
const ENCODE_DEBOUNCE_MS = 300;

const CHECKERBOARD = {
  backgroundImage: 'repeating-conic-gradient(#131f35 0% 25%, #0d1524 0% 50%)',
  backgroundSize: '20px 20px',
};

export default function ImageCompressor() {
  const [source, setSource] = useState<Source | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);

  const [outputFormat, setOutputFormat] = useState<OutputFormat>('original');
  const [quality, setQuality] = useState(DEFAULT_QUALITY);
  const [dims, setDims] = useState<Dimensions>({ width: 0, height: 0 });
  const [widthInput, setWidthInput] = useState('');
  const [heightInput, setHeightInput] = useState('');
  const [lockAspect, setLockAspect] = useState(true);

  const [result, setResult] = useState<Result | null>(null);
  const [processing, setProcessing] = useState(false);
  const [encodeError, setEncodeError] = useState<string | null>(null);
  const [compare, setCompare] = useState(50);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const requestId = useRef(0);

  const ids = {
    quality: useId(),
    width: useId(),
    height: useId(),
    compare: useId(),
    formatLabel: useId(),
  };

  const targetFormat = source ? resolveFormat(outputFormat, source.format) : 'webp';
  const targetInfo = FORMAT_INFO[targetFormat];
  const dimsError = source ? validateDimensions(dims) : null;

  // Libera la memoria de la imagen original al reemplazarla o al salir.
  useEffect(() => {
    return () => {
      if (source) {
        source.bitmap.close();
        URL.revokeObjectURL(source.url);
      }
    };
  }, [source]);

  useEffect(() => {
    return () => {
      if (result) URL.revokeObjectURL(result.url);
    };
  }, [result]);

  // Recodifica automáticamente al cambiar cualquier ajuste (con espera para no saturar el navegador).
  useEffect(() => {
    if (!source || dimsError) {
      // Si había una codificación en espera, se canceló: no dejar el indicador atascado.
      requestId.current++;
      setProcessing(false);
      return;
    }
    const id = ++requestId.current;
    setProcessing(true);
    const timer = window.setTimeout(async () => {
      try {
        const encoded = await encodeImage(source.bitmap, { ...dims, format: targetFormat, quality });
        if (id !== requestId.current) return; // llegó un ajuste más reciente
        setResult({
          blob: encoded.blob,
          url: URL.createObjectURL(encoded.blob),
          format: encoded.format,
          requested: targetFormat,
          dims,
        });
        setEncodeError(null);
      } catch (error) {
        if (id !== requestId.current) return;
        setEncodeError(error instanceof ImageProcessingError ? error.message : 'No se pudo procesar la imagen.');
      } finally {
        if (id === requestId.current) setProcessing(false);
      }
    }, ENCODE_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [source, dims, dimsError, targetFormat, quality]);

  function applyDims(next: Dimensions) {
    setDims(next);
    setWidthInput(String(next.width));
    setHeightInput(String(next.height));
  }

  async function loadFile(file: File) {
    setLoadError(null);
    if (file.size > MAX_FILE_BYTES) {
      setLoadError(`La imagen pesa ${formatBytes(file.size)}. El máximo es ${formatBytes(MAX_FILE_BYTES)}.`);
      return;
    }
    setLoading(true);
    try {
      const header = new Uint8Array(await file.slice(0, 32).arrayBuffer());
      const detected = detectFormat(header, file.name);
      if (!detected.ok) {
        setLoadError(detected.message);
        return;
      }
      const bitmap = await decodeImage(file);
      const original = { width: bitmap.width, height: bitmap.height };
      requestId.current++; // descarta codificaciones pendientes de la imagen anterior
      setResult(null);
      setEncodeError(null);
      setCompare(50);
      setSource({ file, bitmap, format: detected.format, dims: original, url: URL.createObjectURL(file) });
      applyDims(fitWithinLimits(original));
    } catch (error) {
      setLoadError(error instanceof ImageProcessingError ? error.message : 'No se pudo cargar la imagen.');
    } finally {
      setLoading(false);
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) void loadFile(file);
    event.target.value = '';
  }

  function handleDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) void loadFile(file);
  }

  const dragHandlers = {
    onDragOver: (event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      setDragging(true);
    },
    onDragLeave: () => setDragging(false),
    onDrop: handleDrop,
  };

  function handleWidthChange(event: ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value;
    setWidthInput(raw);
    const value = Number(raw);
    if (!source || raw === '' || !Number.isInteger(value) || value < 1) return;
    if (lockAspect) {
      const next = scaleFromWidth(source.dims, value);
      setDims(next);
      setHeightInput(String(next.height));
    } else {
      setDims((prev) => ({ ...prev, width: value }));
    }
  }

  function handleHeightChange(event: ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value;
    setHeightInput(raw);
    const value = Number(raw);
    if (!source || raw === '' || !Number.isInteger(value) || value < 1) return;
    if (lockAspect) {
      const next = scaleFromHeight(source.dims, value);
      setDims(next);
      setWidthInput(String(next.width));
    } else {
      setDims((prev) => ({ ...prev, height: value }));
    }
  }

  function toggleLock() {
    const next = !lockAspect;
    setLockAspect(next);
    // Al volver a bloquear, se recalcula el alto a partir del ancho actual.
    if (next && source) applyDims(scaleFromWidth(source.dims, dims.width));
  }

  // ---------- Vista inicial: zona de carga ----------
  if (!source) {
    return (
      <div>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          {...dragHandlers}
          disabled={loading}
          className={`flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-16 text-center transition-[border-color,background-color,box-shadow] duration-200 ${
            dragging
              ? 'border-brand bg-brand-muted shadow-[0_0_40px_-8px_var(--brand-glow)] motion-safe:animate-pulse'
              : 'border-subtle bg-canvas hover:border-active hover:bg-brand-muted/30'
          }`}
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-active bg-brand-muted text-brand" aria-hidden="true">
            <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
            </svg>
          </span>
          <span className="mt-5 font-display text-lg font-semibold text-primary">
            {loading ? 'Cargando imagen…' : dragging ? 'Suelta la imagen aquí' : 'Arrastra una imagen o haz clic para elegirla'}
          </span>
          <span className="mt-2 text-sm text-secondary">JPG, PNG o WebP · hasta {formatBytes(MAX_FILE_BYTES)}</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
        />
        {loadError && (
          <p role="alert" className="mt-4 rounded-xl border border-error/40 bg-error/10 px-4 py-3 text-sm text-error">
            {loadError}
          </p>
        )}
      </div>
    );
  }

  // ---------- Vista de trabajo ----------
  const savings = result ? savingsPercent(source.file.size, result.blob.size) : null;
  const formatFellBack = result && result.format !== result.requested;
  const isStale = processing || (result !== null && (result.dims.width !== dims.width || result.dims.height !== dims.height));

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      {/* Comparador y estadísticas */}
      <div className="min-w-0 space-y-4" {...dragHandlers}>
        <div
          className="relative overflow-hidden rounded-xl border border-subtle"
          style={{ ...CHECKERBOARD, aspectRatio: `${source.dims.width} / ${source.dims.height}`, maxHeight: '32rem' }}
        >
          {result && (
            <img src={result.url} alt="Imagen optimizada" className="absolute inset-0 h-full w-full object-contain" draggable={false} />
          )}
          <img
            src={source.url}
            alt="Imagen original"
            className="absolute inset-0 h-full w-full object-contain"
            style={{ clipPath: result ? `inset(0 ${100 - compare}% 0 0)` : undefined }}
            draggable={false}
          />
          {result && (
            <>
              <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-brand shadow-[0_0_12px_var(--brand-glow)]" style={{ left: `${compare}%` }} aria-hidden="true">
                <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand bg-canvas text-brand">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18-6-6 6-6M15 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
              <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-canvas/85 px-2 py-1 font-mono text-xs text-primary">Original</span>
              <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-canvas/85 px-2 py-1 font-mono text-xs text-brand">Resultado</span>
              <label htmlFor={ids.compare} className="sr-only">
                Comparar original y resultado
              </label>
              <input
                id={ids.compare}
                type="range"
                min={0}
                max={100}
                value={compare}
                onChange={(event) => setCompare(Number(event.target.value))}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </>
          )}
          {isStale && (
            <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-canvas/90 px-3 py-1 text-xs text-brand">
              Procesando…
            </span>
          )}
          {dragging && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center border-2 border-dashed border-brand bg-canvas/85 font-medium text-brand">
              Suelta para cambiar de imagen
            </div>
          )}
        </div>

        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Original" value={formatBytes(source.file.size)} detail={`${FORMAT_INFO[source.format].label} · ${source.dims.width}×${source.dims.height}`} />
          <Stat
            label="Resultado"
            value={result ? formatBytes(result.blob.size) : '…'}
            detail={result ? `${FORMAT_INFO[result.format].label} · ${result.dims.width}×${result.dims.height}` : 'Procesando'}
          />
          <Stat
            label="Ahorro"
            value={savings === null ? '…' : `${savings > 0 ? '−' : '+'}${Math.abs(savings).toLocaleString('es')} %`}
            tone={savings === null ? undefined : savings > 0 ? 'success' : 'warning'}
          />
          <Stat label="Privacidad" value="100 % local" detail="Sin metadatos EXIF/GPS" tone="success" />
        </dl>

        <div aria-live="polite" className="space-y-2 text-sm">
          {encodeError && <p className="rounded-xl border border-error/40 bg-error/10 px-4 py-3 text-error">{encodeError}</p>}
          {formatFellBack && (
            <p className="rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-warning">
              Tu navegador no puede generar {FORMAT_INFO[result.requested].label}; se ha usado {FORMAT_INFO[result.format].label} en su lugar.
            </p>
          )}
          {savings !== null && savings <= 0 && !formatFellBack && (
            <p className="rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-secondary">
              El resultado pesa más que el original: la imagen ya estaba bien optimizada.
              {targetFormat === 'png' ? ' Prueba a convertirla a WebP o a reducir sus dimensiones.' : ' Prueba a bajar la calidad o reducir sus dimensiones.'}
            </p>
          )}
        </div>
      </div>

      {/* Controles */}
      <div className="space-y-6">
        <fieldset>
          <legend id={ids.formatLabel} className="text-sm font-medium text-primary">
            Formato de salida
          </legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {OUTPUT_OPTIONS.map((option) => (
              <label
                key={option}
                className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand ${
                  outputFormat === option ? 'border-active bg-brand-muted text-brand' : 'border-subtle bg-canvas text-secondary hover:border-active hover:text-primary'
                }`}
              >
                <input
                  type="radio"
                  name="output-format"
                  value={option}
                  checked={outputFormat === option}
                  onChange={() => setOutputFormat(option)}
                  className="sr-only"
                />
                {option === 'original' ? `Original (${FORMAT_INFO[source.format].label})` : FORMAT_INFO[option].label}
              </label>
            ))}
          </div>
          {source.format === 'png' && outputFormat === 'original' && (
            <p className="mt-2 text-xs text-muted">Consejo: convierte a WebP para reducir mucho el peso manteniendo la transparencia.</p>
          )}
          {targetFormat === 'jpeg' && source.format !== 'jpeg' && (
            <p className="mt-2 text-xs text-muted">JPG no admite transparencia: las zonas transparentes se rellenarán de blanco.</p>
          )}
        </fieldset>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor={ids.quality} className="text-sm font-medium text-primary">
              Calidad
            </label>
            <span className="font-mono text-sm text-brand">{targetInfo.lossy ? `${quality} %` : '—'}</span>
          </div>
          <input
            id={ids.quality}
            type="range"
            min={MIN_QUALITY}
            max={MAX_QUALITY}
            value={quality}
            disabled={!targetInfo.lossy}
            onChange={(event) => setQuality(Number(event.target.value))}
            className="mt-3 h-2 w-full cursor-pointer accent-[var(--brand-primary)] disabled:cursor-not-allowed disabled:opacity-40"
          />
          <p className="mt-2 text-xs text-muted">
            {targetInfo.lossy
              ? 'Entre 70 % y 85 % suele ser imperceptible a simple vista.'
              : 'PNG es un formato sin pérdida: la calidad no se ajusta.'}
          </p>
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-primary">Dimensiones (px)</legend>
          <div className="mt-3 flex items-end gap-2">
            <div className="flex-1">
              <label htmlFor={ids.width} className="text-xs text-muted">
                Ancho
              </label>
              <input
                id={ids.width}
                type="number"
                inputMode="numeric"
                min={1}
                value={widthInput}
                onChange={handleWidthChange}
                onBlur={() => setWidthInput(String(dims.width))}
                className="mt-1 w-full rounded-xl border border-subtle bg-canvas px-3 py-2 font-mono text-sm text-primary transition-colors hover:border-active focus:border-active focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={toggleLock}
              aria-pressed={lockAspect}
              aria-label={lockAspect ? 'Proporción bloqueada. Pulsa para desbloquear' : 'Proporción libre. Pulsa para bloquear'}
              title={lockAspect ? 'Mantener proporción: activado' : 'Mantener proporción: desactivado'}
              className="mb-px flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-subtle bg-surface-elevated text-secondary transition-colors hover:border-active aria-pressed:border-active aria-pressed:text-brand"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {lockAspect ? (
                  <path d="M7 11V7a5 5 0 0 1 10 0v4M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z" />
                ) : (
                  <path d="M7 11V7a5 5 0 0 1 9.9-1M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z" />
                )}
              </svg>
            </button>
            <div className="flex-1">
              <label htmlFor={ids.height} className="text-xs text-muted">
                Alto
              </label>
              <input
                id={ids.height}
                type="number"
                inputMode="numeric"
                min={1}
                value={heightInput}
                onChange={handleHeightChange}
                onBlur={() => setHeightInput(String(dims.height))}
                className="mt-1 w-full rounded-xl border border-subtle bg-canvas px-3 py-2 font-mono text-sm text-primary transition-colors hover:border-active focus:border-active focus:outline-none"
              />
            </div>
          </div>
          <div className="mt-3 flex gap-2" role="group" aria-label="Tamaño rápido">
            {PERCENT_PRESETS.map((percent) => {
              const preset = scaleByPercent(source.dims, percent);
              const active = preset.width === dims.width && preset.height === dims.height;
              return (
                <button
                  key={percent}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setLockAspect(true);
                    applyDims(preset);
                  }}
                  className="flex-1 rounded-lg border border-subtle py-1.5 font-mono text-xs text-secondary transition-colors hover:border-active hover:text-primary aria-pressed:border-active aria-pressed:bg-brand-muted aria-pressed:text-brand"
                >
                  {percent} %
                </button>
              );
            })}
          </div>
          {dimsError && <p className="mt-2 text-xs text-error">{dimsError}</p>}
        </fieldset>

        <div className="space-y-2 border-t border-subtle pt-6">
          <a
            href={result && !isStale ? result.url : undefined}
            download={result ? outputFileName(source.file.name, result.format) : undefined}
            aria-disabled={!result || isStale}
            onClick={(event) => {
              if (!result || isStale) event.preventDefault();
            }}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition-[background-color,box-shadow,opacity] duration-200 ${
              result && !isStale
                ? 'bg-brand text-on-brand hover:bg-brand-hover hover:shadow-[0_0_24px_0_var(--brand-glow)]'
                : 'cursor-not-allowed bg-brand/40 text-on-brand'
            }`}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            {isStale ? 'Procesando…' : 'Descargar imagen'}
          </a>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full rounded-xl border border-subtle bg-surface-elevated px-6 py-3 text-sm font-semibold text-primary transition-colors hover:border-active"
          >
            Elegir otra imagen
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
          />
          {loadError && (
            <p role="alert" className="rounded-xl border border-error/40 bg-error/10 px-4 py-3 text-sm text-error">
              {loadError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, detail, tone }: { label: string; value: string; detail?: string; tone?: 'success' | 'warning' }) {
  const color = tone === 'success' ? 'text-success' : tone === 'warning' ? 'text-warning' : 'text-primary';
  return (
    <div className="rounded-xl border border-subtle bg-canvas p-3">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className={`mt-1 font-mono text-base font-semibold ${color}`}>{value}</dd>
      {detail && <dd className="mt-0.5 truncate text-xs text-muted">{detail}</dd>}
    </div>
  );
}

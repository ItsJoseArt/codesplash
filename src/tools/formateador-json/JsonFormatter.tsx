/**
 * Isla React del Formateador y Validador JSON (RF-12 a RF-16, HU-01).
 * Todo el procesamiento ocurre en el navegador; el JSON nunca sale del equipo.
 */
import { useDeferredValue, useId, useMemo, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { downloadText } from '../shared/download';
import { useCopyToClipboard } from '../shared/useCopyToClipboard';
import {
  SAMPLE_JSON,
  byteSize,
  formatBytes,
  formatTokens,
  highlightSegments,
  minifyTokens,
  parseJson,
  type HighlightKind,
  type IndentOption,
  type JsonError,
} from './json-tools';

type Mode = 'pretty' | 'minify';

/** Límite recomendado para no bloquear el navegador con archivos enormes. */
const MAX_FILE_BYTES = 10 * 1024 * 1024;
/** Por encima de este tamaño el resultado se muestra sin colores para mantener la fluidez. */
const MAX_HIGHLIGHT_CHARS = 200_000;

const HIGHLIGHT_CLASS: Record<HighlightKind, string> = {
  key: 'text-brand',
  string: 'text-success',
  number: 'text-warning',
  literal: 'text-violet-300',
  punct: 'text-muted',
  plain: '',
};

const INDENT_LABELS: Record<IndentOption, string> = {
  '2': '2 espacios',
  '4': '4 espacios',
  tab: 'Tabulación',
};

const secondaryButton =
  'inline-flex items-center gap-2 rounded-xl border border-subtle bg-surface-elevated px-3.5 py-2 text-sm font-medium text-primary transition-colors hover:border-active disabled:cursor-not-allowed disabled:opacity-50';

export default function JsonFormatter() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<Mode>('pretty');
  const [indent, setIndent] = useState<IndentOption>('2');
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { state: copyState, copy } = useCopyToClipboard();

  const ids = { input: useId(), error: useId(), status: useId(), indent: useId() };

  // Valida sin bloquear la escritura en entradas grandes.
  const deferredInput = useDeferredValue(input);
  const isEmpty = deferredInput.trim() === '';
  const result = useMemo(() => (isEmpty ? null : parseJson(deferredInput)), [deferredInput, isEmpty]);

  const output = useMemo(() => {
    if (!result?.ok) return '';
    return mode === 'pretty' ? formatTokens(result.tokens, indent) : minifyTokens(result.tokens);
  }, [result, mode, indent]);

  const segments = useMemo(
    () => (output && output.length <= MAX_HIGHLIGHT_CHARS ? highlightSegments(output) : null),
    [output],
  );

  const sizes = useMemo(
    () => (output ? { before: byteSize(deferredInput), after: byteSize(output) } : null),
    [output, deferredInput],
  );

  async function loadFile(file: File) {
    setFileError(null);
    if (file.size > MAX_FILE_BYTES) {
      setFileError(`El archivo pesa ${formatBytes(file.size)}. El máximo recomendado es ${formatBytes(MAX_FILE_BYTES)}.`);
      return;
    }
    try {
      setInput(await file.text());
      setFileName(file.name);
    } catch {
      setFileError('No se pudo leer el archivo. Comprueba que sea un archivo de texto.');
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) void loadFile(file);
    event.target.value = ''; // permite volver a cargar el mismo archivo
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) void loadFile(file);
  }

  function clear() {
    setInput('');
    setFileName(null);
    setFileError(null);
    textareaRef.current?.focus();
  }

  function goToError(error: JsonError) {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.focus();
    textarea.setSelectionRange(error.position, Math.min(error.position + 1, input.length));
  }

  function download() {
    const base = fileName?.replace(/\.json$/i, '') || 'codesplash';
    downloadText(`${base}${mode === 'minify' ? '.min' : '.formateado'}.json`, output, 'application/json');
  }

  return (
    <div className="space-y-4">
      {/* Barra de acciones */}
      <div className="flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Modo de salida" className="inline-flex rounded-xl border border-subtle bg-canvas p-1">
          {(['pretty', 'minify'] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={mode === value}
              onClick={() => setMode(value)}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-secondary transition-colors hover:text-primary aria-pressed:bg-brand aria-pressed:text-on-brand"
            >
              {value === 'pretty' ? 'Formatear' : 'Minificar'}
            </button>
          ))}
        </div>

        <label htmlFor={ids.indent} className="sr-only">
          Indentación
        </label>
        <select
          id={ids.indent}
          value={indent}
          disabled={mode === 'minify'}
          onChange={(event) => setIndent(event.target.value as IndentOption)}
          className="rounded-xl border border-subtle bg-surface-elevated px-3 py-2 text-sm text-primary transition-colors hover:border-active focus:border-active focus:outline-none disabled:opacity-50"
        >
          {(Object.keys(INDENT_LABELS) as IndentOption[]).map((value) => (
            <option key={value} value={value}>
              Indentación: {INDENT_LABELS[value]}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap gap-2 sm:ml-auto">
          <button type="button" onClick={() => fileInputRef.current?.click()} className={secondaryButton}>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
            </svg>
            Cargar .json
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json,text/plain"
            onChange={handleFileChange}
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={() => {
              setInput(SAMPLE_JSON);
              setFileName(null);
              setFileError(null);
            }}
            className={secondaryButton}
          >
            Ejemplo
          </button>
          <button type="button" onClick={clear} disabled={!input} className={secondaryButton}>
            Limpiar
          </button>
        </div>
      </div>

      {fileError && (
        <p role="alert" className="rounded-xl border border-error/40 bg-error/10 px-4 py-3 text-sm text-error">
          {fileError}
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Entrada */}
        <div className="flex min-w-0 flex-col">
          <div className="mb-2 flex items-center justify-between gap-3">
            <label htmlFor={ids.input} className="text-sm font-medium text-primary">
              Entrada {fileName && <span className="font-normal text-muted">· {fileName}</span>}
            </label>
            <StatusPill id={ids.status} empty={isEmpty} valid={result?.ok ?? false} />
          </div>
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className="relative"
          >
            <textarea
              ref={textareaRef}
              id={ids.input}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder='Pega aquí tu JSON, arrastra un archivo .json o pulsa «Ejemplo». Ej.: {"nombre": "CodeSplash"}'
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              wrap="off"
              aria-invalid={result !== null && !result.ok}
              aria-describedby={result && !result.ok ? ids.error : undefined}
              className={`h-80 w-full resize-y rounded-xl border bg-canvas p-4 font-mono text-sm leading-relaxed text-primary placeholder:text-muted transition-[border-color,box-shadow] focus:outline-none lg:h-[28rem] ${
                result && !result.ok
                  ? 'border-error/60 focus:border-error'
                  : 'border-subtle hover:border-active focus:border-active focus:shadow-[0_0_0_4px_var(--brand-primary-muted)]'
              }`}
            />
            {dragging && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl border-2 border-dashed border-brand bg-canvas/90 font-medium text-brand">
                Suelta el archivo para cargarlo
              </div>
            )}
          </div>

          {result && !result.ok && <ErrorDetails id={ids.error} error={result.error} onGoTo={() => goToError(result.error)} />}
        </div>

        {/* Resultado */}
        <div className="flex min-w-0 flex-col">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-primary">
              Resultado
              {sizes && (
                <span className="ml-2 font-mono text-xs font-normal text-muted">
                  {formatBytes(sizes.before)} → {formatBytes(sizes.after)}
                </span>
              )}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => copy(output)}
                disabled={!output}
                className={`${secondaryButton} ${copyState === 'copied' ? 'border-success text-success' : ''}`}
              >
                {copyState === 'copied' ? '✓ Copiado' : 'Copiar'}
              </button>
              <button type="button" onClick={download} disabled={!output} className={secondaryButton}>
                Descargar
              </button>
            </div>
          </div>

          <div className="h-80 overflow-auto rounded-xl border border-subtle bg-canvas lg:h-[28rem]">
            {output ? (
              <pre className="p-4 font-mono text-sm leading-relaxed text-primary" aria-label="JSON resultante">
                <code>
                  {segments
                    ? segments.map((segment, i) =>
                        segment.kind === 'plain' ? (
                          segment.text
                        ) : (
                          <span key={i} className={HIGHLIGHT_CLASS[segment.kind]}>
                            {segment.text}
                          </span>
                        ),
                      )
                    : output}
                </code>
              </pre>
            ) : (
              <p className="flex h-full items-center justify-center p-6 text-center text-sm text-muted">
                {isEmpty ? 'El resultado aparecerá aquí.' : 'Corrige el error para ver el resultado.'}
              </p>
            )}
          </div>

          <p role="status" aria-live="polite" className="mt-2 min-h-5 text-xs text-muted">
            {copyState === 'copied' && <span className="text-success">Resultado copiado al portapapeles.</span>}
            {copyState === 'error' && (
              <span className="text-error">No se pudo copiar automáticamente. Selecciona el texto y cópialo a mano.</span>
            )}
            {copyState === 'idle' && output && !segments && 'Resaltado de sintaxis desactivado en archivos grandes para mantener la fluidez.'}
          </p>
        </div>
      </div>
    </div>
  );
}

function StatusPill({ id, empty, valid }: { id: string; empty: boolean; valid: boolean }) {
  const base = 'inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs font-medium leading-none';
  return (
    <span id={id} role="status" aria-live="polite">
      {empty ? (
        <span className={`${base} border border-subtle text-muted`}>Esperando JSON</span>
      ) : valid ? (
        <span className={`${base} bg-success/15 text-success`}>✓ JSON válido</span>
      ) : (
        <span className={`${base} bg-error/15 text-error`}>✗ JSON no válido</span>
      )}
    </span>
  );
}

/** Ventana de la línea con error y un indicador ^ bajo la columna exacta. */
function ErrorDetails({ id, error, onGoTo }: { id: string; error: JsonError; onGoTo: () => void }) {
  const WINDOW = 60;
  const line = error.lineText.replace(/\t/g, ' ');
  const start = Math.max(0, error.column - 1 - WINDOW / 2);
  const prefix = start > 0 ? '…' : '';
  const snippet = prefix + line.slice(start, start + WINDOW) + (line.length > start + WINDOW ? '…' : '');
  const caret = ' '.repeat(prefix.length + error.column - 1 - start) + '^';

  return (
    <div id={id} className="mt-3 rounded-xl border border-error/40 bg-error/10 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="text-sm font-medium text-primary">{error.message}</p>
        <button type="button" onClick={onGoTo} className="shrink-0 text-xs font-semibold text-error underline underline-offset-2 hover:text-primary">
          Ir al error
        </button>
      </div>
      <p className="mt-1 font-mono text-xs text-error">
        Línea {error.line}, columna {error.column}
      </p>
      {line.trim() && (
        <pre className="mt-3 overflow-x-auto rounded-lg bg-canvas p-3 font-mono text-xs leading-relaxed" aria-hidden="true">
          <span className="text-secondary">{snippet}</span>
          {'\n'}
          <span className="font-bold text-error">{caret}</span>
        </pre>
      )}
    </div>
  );
}

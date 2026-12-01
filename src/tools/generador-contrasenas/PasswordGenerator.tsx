/**
 * Isla React del Generador de Contraseñas Seguras (RF-22 a RF-25, HU-03).
 * Todo ocurre en el navegador: no hay red, ni almacenamiento, ni registros.
 */
import { useCallback, useEffect, useId, useRef, useState, type ChangeEvent } from 'react';
import {
  AMBIGUOUS,
  DEFAULT_OPTIONS,
  MAX_LENGTH,
  MIN_LENGTH,
  clampLength,
  estimateStrength,
  generatePassword,
  type CharsetKey,
  type GeneratorOptions,
  type StrengthLevel,
} from './generator';

const CHARSET_LABELS: { key: CharsetKey; label: string; sample: string }[] = [
  { key: 'upper', label: 'Mayúsculas', sample: 'A-Z' },
  { key: 'lower', label: 'Minúsculas', sample: 'a-z' },
  { key: 'digits', label: 'Números', sample: '0-9' },
  { key: 'symbols', label: 'Símbolos', sample: '!@#$%' },
];

// Clases completas (no interpoladas) para que Tailwind las detecte.
const STRENGTH_STYLES: Record<StrengthLevel, { bar: string; text: string }> = {
  weak: { bar: 'bg-error', text: 'text-error' },
  medium: { bar: 'bg-warning', text: 'text-warning' },
  strong: { bar: 'bg-brand', text: 'text-brand' },
  'very-strong': { bar: 'bg-success', text: 'text-success' },
};

type CopyState = 'idle' | 'copied' | 'error';

const COPY_FEEDBACK_MS = 2000;

export default function PasswordGenerator() {
  const [options, setOptions] = useState<GeneratorOptions>(DEFAULT_OPTIONS);
  const [lengthInput, setLengthInput] = useState(String(DEFAULT_OPTIONS.length));
  const [password, setPassword] = useState('');
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const copyTimer = useRef<number | undefined>(undefined);

  const ids = {
    output: useId(),
    range: useId(),
    number: useId(),
    status: useId(),
  };

  const regenerate = useCallback(() => {
    setPassword(generatePassword(options));
    setCopyState('idle');
  }, [options]);

  // Se genera en el cliente (no en el servidor) para que la contraseña nunca exista en el HTML.
  useEffect(() => {
    regenerate();
  }, [regenerate]);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const strength = estimateStrength(options);
  const styles = STRENGTH_STYLES[strength.level];
  const activeCount = Object.values(options.charsets).filter(Boolean).length;

  function setLength(value: number) {
    const length = clampLength(value);
    setOptions((prev) => ({ ...prev, length }));
    setLengthInput(String(length));
  }

  function handleNumberChange(event: ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value;
    setLengthInput(raw);
    const value = Number(raw);
    // Solo se aplica cuando el valor es válido; al salir del campo se corrige.
    if (raw !== '' && Number.isInteger(value) && value >= MIN_LENGTH && value <= MAX_LENGTH) {
      setOptions((prev) => ({ ...prev, length: value }));
    }
  }

  function toggleCharset(key: CharsetKey) {
    setOptions((prev) => {
      const next = { ...prev.charsets, [key]: !prev.charsets[key] };
      // RF-23: impedir desmarcar todas las opciones.
      if (!Object.values(next).some(Boolean)) return prev;
      return { ...prev, charsets: next };
    });
  }

  async function copy() {
    if (!password) return;
    window.clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(password);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
    copyTimer.current = window.setTimeout(() => setCopyState('idle'), COPY_FEEDBACK_MS);
  }

  return (
    <div className="space-y-8">
      {/* Resultado */}
      <div>
        <div className="flex flex-col gap-3 rounded-xl border border-subtle bg-canvas p-4 sm:flex-row sm:items-center sm:p-5">
          <output
            id={ids.output}
            aria-label="Contraseña generada"
            className="min-h-8 flex-1 break-all font-mono text-xl leading-snug text-primary sm:text-2xl"
          >
            {password || <span className="text-muted">Generando…</span>}
          </output>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={regenerate}
              aria-label="Generar otra contraseña"
              title="Generar otra"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-subtle bg-surface-elevated text-secondary transition-colors hover:border-active hover:text-primary"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={copy}
              disabled={!password}
              className={`flex h-12 min-w-32 items-center justify-center gap-2 rounded-xl px-5 font-semibold transition-[background-color,box-shadow,color] duration-200 disabled:opacity-50 ${
                copyState === 'copied'
                  ? 'bg-success text-on-brand'
                  : 'bg-brand text-on-brand hover:bg-brand-hover hover:shadow-[0_0_24px_0_var(--brand-glow)]'
              }`}
            >
              {copyState === 'copied' ? (
                <>
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Copiado
                </>
              ) : (
                <>
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 9h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V9ZM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
                  </svg>
                  Copiar
                </>
              )}
            </button>
          </div>
        </div>

        <p id={ids.status} role="status" aria-live="polite" className="mt-2 min-h-5 text-sm">
          {copyState === 'copied' && <span className="text-success">Contraseña copiada al portapapeles.</span>}
          {copyState === 'error' && (
            <span className="text-error">No se pudo copiar automáticamente. Selecciona la contraseña y cópiala a mano.</span>
          )}
        </p>

        {/* Medidor de fortaleza */}
        <div className="mt-2">
          <div className="flex items-center justify-between gap-4 text-sm">
            <p>
              <span className="text-secondary">Fortaleza: </span>
              <strong className={`font-semibold ${styles.text}`}>{strength.label}</strong>
            </p>
            <p className="font-mono text-xs text-muted">≈ {Math.round(strength.bits)} bits de entropía</p>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden="true">
            {[1, 2, 3, 4].map((segment) => (
              <span
                key={segment}
                className={`h-1.5 rounded-full transition-colors duration-300 ${
                  segment <= strength.score ? styles.bar : 'bg-surface-elevated'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Longitud */}
      <fieldset>
        <legend className="text-sm font-medium text-primary">Longitud</legend>
        <div className="mt-3 flex items-center gap-4">
          <label htmlFor={ids.range} className="sr-only">
            Longitud de la contraseña (deslizador)
          </label>
          <input
            id={ids.range}
            type="range"
            min={MIN_LENGTH}
            max={MAX_LENGTH}
            value={options.length}
            onChange={(event) => setLength(Number(event.target.value))}
            className="h-2 flex-1 cursor-pointer accent-[var(--brand-primary)]"
          />
          <label htmlFor={ids.number} className="sr-only">
            Longitud de la contraseña (número)
          </label>
          <input
            id={ids.number}
            type="number"
            inputMode="numeric"
            min={MIN_LENGTH}
            max={MAX_LENGTH}
            value={lengthInput}
            onChange={handleNumberChange}
            onBlur={() => setLength(Number(lengthInput))}
            className="w-20 rounded-xl border border-subtle bg-canvas px-3 py-2 text-center font-mono text-primary transition-colors hover:border-active focus:border-active focus:outline-none"
          />
        </div>
        <p className="mt-2 text-xs text-muted">
          Entre {MIN_LENGTH} y {MAX_LENGTH} caracteres. Recomendamos 16 o más.
        </p>
      </fieldset>

      {/* Tipos de caracteres */}
      <fieldset>
        <legend className="text-sm font-medium text-primary">Caracteres incluidos</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {CHARSET_LABELS.map(({ key, label, sample }) => {
            const checked = options.charsets[key];
            const isLast = checked && activeCount === 1;
            return (
              <label
                key={key}
                title={isLast ? 'Debe quedar al menos un tipo de carácter' : undefined}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${
                  checked ? 'border-active bg-brand-muted/50' : 'border-subtle bg-canvas hover:border-active'
                } ${isLast ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={isLast}
                  onChange={() => toggleCharset(key)}
                  className="h-4 w-4 accent-[var(--brand-primary)]"
                />
                <span className="flex-1 text-sm text-primary">{label}</span>
                <span className="font-mono text-xs text-muted">{sample}</span>
              </label>
            );
          })}
        </div>

        <label className="mt-3 flex cursor-pointer items-center gap-3 rounded-xl border border-subtle bg-canvas px-4 py-3 transition-colors hover:border-active">
          <input
            type="checkbox"
            checked={options.excludeAmbiguous}
            onChange={() => setOptions((prev) => ({ ...prev, excludeAmbiguous: !prev.excludeAmbiguous }))}
            className="h-4 w-4 accent-[var(--brand-primary)]"
          />
          <span className="flex-1 text-sm text-primary">Excluir caracteres ambiguos</span>
          <span className="font-mono text-xs text-muted">{AMBIGUOUS.split('').join(' ')}</span>
        </label>
      </fieldset>
    </div>
  );
}

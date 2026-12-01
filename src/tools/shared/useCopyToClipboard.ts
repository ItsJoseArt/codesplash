/**
 * Copiado al portapapeles con estado de confirmación temporal (DISEÑO_SISTEMA §4.3:
 * "Copiar" → "✓ Copiado" durante 2 segundos). Compartido por todas las herramientas.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyState = 'idle' | 'copied' | 'error';

const FEEDBACK_MS = 2000;

export function useCopyToClipboard() {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async (text: string) => {
    if (!text) return;
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('error');
    }
    timer.current = window.setTimeout(() => setState('idle'), FEEDBACK_MS);
  }, []);

  const reset = useCallback(() => {
    window.clearTimeout(timer.current);
    setState('idle');
  }, []);

  return { state, copy, reset };
}

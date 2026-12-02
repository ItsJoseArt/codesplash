/**
 * Isla del buscador unificado (RF-26 a RF-28).
 * Carga /search-index.json una sola vez y filtra en memoria, sin red externa.
 * Sincroniza la consulta con ?q= para que los resultados se puedan compartir.
 */
import { useEffect, useId, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { searchItems, type SearchItem } from '../../lib/search';

interface Suggestion {
  label: string;
  href: string;
}

interface Props {
  suggestions: Suggestion[];
}

type Status = 'loading' | 'ready' | 'error';

const TYPE_LABEL: Record<SearchItem['type'], string> = {
  tool: 'Herramienta',
  article: 'Artículo',
};

export default function SiteSearch({ suggestions }: Props) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<SearchItem[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const statusId = useId();

  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get('q') ?? '';
    setQuery(initial);
    inputRef.current?.focus();

    const controller = new AbortController();
    fetch('/search-index.json', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SearchItem[]>;
      })
      .then((data) => {
        setIndex(data);
        setStatus('ready');
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setStatus('error');
      });

    return () => controller.abort();
  }, []);

  const results = useMemo(() => searchItems(index, query), [index, query]);
  const hasQuery = query.trim().length > 0;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setQuery(value);
    const url = new URL(window.location.href);
    if (value.trim()) url.searchParams.set('q', value);
    else url.searchParams.delete('q');
    window.history.replaceState(null, '', url);
  }

  let statusMessage = '';
  if (status === 'error') statusMessage = 'No se pudo cargar el índice de búsqueda. Recarga la página para intentarlo de nuevo.';
  else if (hasQuery && status === 'ready')
    statusMessage = results.length === 1 ? '1 resultado' : `${results.length} resultados`;

  return (
    <div>
      <form action="/buscar/" method="get" role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor={inputId} className="sr-only">
          Buscar artículos y herramientas
        </label>
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            id={inputId}
            name="q"
            type="search"
            value={query}
            onChange={handleChange}
            placeholder="Busca «JSON», «contraseñas», «Python»…"
            autoComplete="off"
            spellCheck={false}
            aria-describedby={statusId}
            className="w-full rounded-2xl border border-subtle bg-surface py-4 pl-12 pr-4 text-lg text-primary placeholder:text-muted transition-[border-color,box-shadow] duration-200 hover:border-active focus:border-active focus:shadow-[0_0_0_4px_var(--brand-primary-muted)] focus:outline-none"
          />
        </div>
      </form>

      <p id={statusId} role="status" aria-live="polite" className="mt-4 min-h-6 text-sm text-muted">
        {statusMessage}
      </p>

      {hasQuery && status === 'ready' && results.length > 0 && (
        <ul className="mt-2 space-y-3">
          {results.map((item) => (
            <li key={item.url}>
              <a
                href={item.url}
                className="group block rounded-2xl border border-subtle bg-surface p-5 transition-[border-color,transform] duration-[250ms] ease-splash hover:-translate-y-0.5 hover:border-active"
              >
                <span className="flex flex-wrap items-center gap-2">
                  <span
                    className={
                      item.type === 'tool'
                        ? 'rounded-md bg-success/15 px-2 py-1 font-mono text-xs font-medium leading-none text-success'
                        : 'rounded-md bg-brand-muted px-2 py-1 font-mono text-xs font-medium leading-none text-brand'
                    }
                  >
                    {TYPE_LABEL[item.type]}
                  </span>
                  <span className="text-xs text-muted">{item.group}</span>
                </span>
                <span className="mt-3 block font-display text-lg font-semibold text-primary group-hover:text-brand">
                  {item.title}
                </span>
                <span className="mt-1 line-clamp-2 block text-sm text-secondary">{item.description}</span>
              </a>
            </li>
          ))}
        </ul>
      )}

      {hasQuery && status === 'ready' && results.length === 0 && (
        <div className="mt-2 rounded-2xl border border-dashed border-subtle bg-surface/50 p-6">
          <p className="font-display text-lg font-semibold text-primary">
            No encontramos resultados para «{query.trim()}»
          </p>
          <p className="mt-2 text-sm text-secondary">
            Prueba con términos más generales o sin tildes, o explora directamente:
          </p>
          <SuggestionList suggestions={suggestions} />
        </div>
      )}

      {!hasQuery && (
        <div className="mt-2">
          <p className="text-sm font-medium text-secondary">Accesos rápidos</p>
          <SuggestionList suggestions={suggestions} />
        </div>
      )}
    </div>
  );
}

function SuggestionList({ suggestions }: { suggestions: Suggestion[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {suggestions.map((s) => (
        <li key={s.href}>
          <a
            href={s.href}
            className="block rounded-full border border-subtle px-4 py-2 text-sm text-secondary transition-colors hover:border-active hover:text-primary"
          >
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

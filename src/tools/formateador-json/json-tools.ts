/**
 * Lógica pura del Formateador y Validador JSON (RF-12 a RF-16).
 *
 * No usa JSON.parse/JSON.stringify para formatear porque:
 * 1. Pierden precisión en números grandes (9007199254740993 → 9007199254740992),
 *    algo habitual con identificadores de bases de datos.
 * 2. Los mensajes de error dependen del navegador, están en inglés y algunos
 *    (Safari) no indican la posición.
 *
 * En su lugar, un analizador léxico + sintáctico valida el texto y conserva el
 * valor original de cada token; el formateo reorganiza esos tokens.
 */

export type IndentOption = '2' | '4' | 'tab';

export type TokenType = '{' | '}' | '[' | ']' | ':' | ',' | 'string' | 'number' | 'literal';

export interface Token {
  type: TokenType;
  raw: string;
  start: number;
}

export interface JsonError {
  message: string;
  /** Posición (índice) del error en el texto original. */
  position: number;
  line: number;
  column: number;
  /** Línea del texto donde ocurre el error, para mostrarla con un indicador. */
  lineText: string;
}

export type ParseResult = { ok: true; tokens: Token[] } | { ok: false; error: JsonError };

/** Límite de anidamiento para no desbordar la pila con entradas patológicas. */
const MAX_DEPTH = 2000;

class JsonSyntaxError extends Error {
  readonly position: number;

  constructor(message: string, position: number) {
    super(message);
    this.position = position;
  }
}

const NUMBER_RE = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;
const WORD_RE = /[A-Za-z_$][\w$]*/y;

function describeChar(char: string): string {
  if (char === '\n') return 'salto de línea';
  if (char === '\t') return 'tabulación';
  return `«${char}»`;
}

class Lexer {
  private pos = 0;
  private readonly text: string;

  constructor(text: string) {
    this.text = text;
    // Algunos editores de Windows añaden un BOM al inicio del archivo: se ignora solo ahí.
    if (text.charCodeAt(0) === 0xfeff) this.pos = 1;
  }

  private skipWhitespace(): void {
    while (this.pos < this.text.length) {
      const c = this.text.charCodeAt(this.pos);
      // espacio, \t, \n y \r
      if (c === 0x20 || c === 0x09 || c === 0x0a || c === 0x0d) this.pos++;
      else break;
    }
  }

  /** Devuelve el siguiente token o null al llegar al final. */
  next(): Token | null {
    this.skipWhitespace();
    if (this.pos >= this.text.length) return null;

    const start = this.pos;
    const char = this.text[start]!;

    if ('{}[]:,'.includes(char)) {
      this.pos++;
      return { type: char as TokenType, raw: char, start };
    }

    if (char === '"') return this.readString(start);

    if (char === "'") {
      throw new JsonSyntaxError('Las cadenas deben ir entre comillas dobles ("), no simples (\').', start);
    }

    if (char === '-' || (char >= '0' && char <= '9')) return this.readNumber(start);

    if (char === '/' && (this.text[start + 1] === '/' || this.text[start + 1] === '*')) {
      throw new JsonSyntaxError('JSON no admite comentarios. Elimínalos para continuar.', start);
    }

    WORD_RE.lastIndex = start;
    const word = WORD_RE.exec(this.text)?.[0];
    if (word) {
      if (word === 'true' || word === 'false' || word === 'null') {
        this.pos += word.length;
        return { type: 'literal', raw: word, start };
      }
      if (word === 'True' || word === 'False' || word === 'None' || word === 'NULL' || word === 'Null') {
        throw new JsonSyntaxError(
          `«${word}» no es válido en JSON. Usa true, false o null en minúsculas.`,
          start,
        );
      }
      if (word === 'undefined' || word === 'NaN' || word === 'Infinity') {
        throw new JsonSyntaxError(`«${word}» no es un valor válido en JSON. Usa null o un número.`, start);
      }
      throw new JsonSyntaxError(
        `Valor no válido «${word}». Si es el nombre de una propiedad o un texto, debe ir entre comillas dobles.`,
        start,
      );
    }

    throw new JsonSyntaxError(`Carácter inesperado ${describeChar(char)}.`, start);
  }

  private readString(start: number): Token {
    let i = start + 1;
    while (i < this.text.length) {
      const char = this.text[i]!;
      if (char === '"') {
        this.pos = i + 1;
        return { type: 'string', raw: this.text.slice(start, i + 1), start };
      }
      if (char === '\\') {
        const esc = this.text[i + 1];
        if (esc === undefined) break;
        if (esc === 'u') {
          if (!/^[0-9a-fA-F]{4}$/.test(this.text.slice(i + 2, i + 6))) {
            throw new JsonSyntaxError('Secuencia \\u no válida: debe tener 4 dígitos hexadecimales (ej. \\u00e9).', i);
          }
          i += 6;
          continue;
        }
        if (!'"\\/bfnrt'.includes(esc)) {
          throw new JsonSyntaxError(`Secuencia de escape no válida «\\${esc}».`, i);
        }
        i += 2;
        continue;
      }
      if (char.charCodeAt(0) < 0x20) {
        throw new JsonSyntaxError(
          char === '\n'
            ? 'Cadena sin cerrar: falta la comilla doble final (") antes del salto de línea.'
            : 'Carácter de control no permitido dentro de una cadena. Usa secuencias como \\t o \\n.',
          i,
        );
      }
      i++;
    }
    throw new JsonSyntaxError('Cadena sin cerrar: falta la comilla doble final (").', start);
  }

  private readNumber(start: number): Token {
    NUMBER_RE.lastIndex = start;
    const match = NUMBER_RE.exec(this.text)?.[0];
    if (!match || match === '-') {
      throw new JsonSyntaxError('Número no válido.', start);
    }
    const end = start + match.length;
    const after = this.text[end];
    if (after !== undefined && /[0-9]/.test(after) && match.replace('-', '') === '0') {
      throw new JsonSyntaxError('Número no válido: JSON no admite ceros a la izquierda (ej. 007).', start);
    }
    if (after === '.' || (after !== undefined && /[A-Za-z_$]/.test(after))) {
      throw new JsonSyntaxError('Número no válido.', start);
    }
    this.pos = end;
    return { type: 'number', raw: match, start };
  }
}

class Parser {
  private readonly lexer: Lexer;
  private readonly text: string;
  private current: Token | null;
  readonly tokens: Token[] = [];

  constructor(text: string) {
    this.text = text;
    this.lexer = new Lexer(text);
    this.current = this.lexer.next();
  }

  private advance(): Token {
    const token = this.current!;
    this.tokens.push(token);
    this.current = this.lexer.next();
    return token;
  }

  private peek(): Token | null {
    return this.current;
  }

  private get endPosition(): number {
    return this.text.trimEnd().length;
  }

  parse(): void {
    if (this.current === null) {
      throw new JsonSyntaxError('El JSON está vacío.', 0);
    }
    this.parseValue(0);
    if (this.current !== null) {
      throw new JsonSyntaxError(
        'Contenido adicional después del final del JSON. ¿Falta una coma o envolver todo en [ ] o { }?',
        this.current.start,
      );
    }
  }

  private parseValue(depth: number): void {
    const token = this.current;
    if (token === null) {
      throw new JsonSyntaxError('Fin inesperado: se esperaba un valor.', this.endPosition);
    }
    if (depth > MAX_DEPTH) {
      throw new JsonSyntaxError(`El JSON está anidado a más de ${MAX_DEPTH} niveles.`, token.start);
    }
    switch (token.type) {
      case '{':
        return this.parseObject(depth);
      case '[':
        return this.parseArray(depth);
      case 'string':
      case 'number':
      case 'literal':
        this.advance();
        return;
      default:
        throw new JsonSyntaxError(`Se esperaba un valor y se encontró «${token.raw}».`, token.start);
    }
  }

  private parseObject(depth: number): void {
    const open = this.advance();
    if (this.current?.type === '}') {
      this.advance();
      return;
    }
    for (;;) {
      const key = this.current;
      if (key === null) {
        throw new JsonSyntaxError(`Fin inesperado: falta cerrar con «}» el objeto abierto en ${this.where(open.start)}.`, this.endPosition);
      }
      if (key.type !== 'string') {
        throw new JsonSyntaxError(
          key.type === '}'
            ? 'Coma sobrante antes de «}». JSON no admite comas finales.'
            : `Se esperaba el nombre de una propiedad entre comillas dobles y se encontró «${key.raw}».`,
          key.type === '}' ? this.lastCommaPosition(key.start) : key.start,
        );
      }
      this.advance();

      if (this.current?.type !== ':') {
        throw new JsonSyntaxError(
          'Falta «:» después del nombre de la propiedad.',
          this.current?.start ?? this.endPosition,
        );
      }
      this.advance();
      this.parseValue(depth + 1);

      const sep = this.current;
      if (sep?.type === ',') {
        this.advance();
        continue;
      }
      if (sep?.type === '}') {
        this.advance();
        return;
      }
      if (sep === null) {
        throw new JsonSyntaxError(`Fin inesperado: falta cerrar con «}» el objeto abierto en ${this.where(open.start)}.`, this.endPosition);
      }
      throw new JsonSyntaxError('Falta una coma «,» entre propiedades o una llave de cierre «}».', sep.start);
    }
  }

  private parseArray(depth: number): void {
    const open = this.advance();
    if (this.current?.type === ']') {
      this.advance();
      return;
    }
    for (;;) {
      // peek() en lugar de this.current: advance() lo modifica y TypeScript no lo detecta dentro del bucle.
      const next = this.peek();
      if (next?.type === ']') {
        throw new JsonSyntaxError(
          'Coma sobrante antes de «]». JSON no admite comas finales.',
          this.lastCommaPosition(next.start),
        );
      }
      if (next === null) {
        throw new JsonSyntaxError(`Fin inesperado: falta cerrar con «]» la lista abierta en ${this.where(open.start)}.`, this.endPosition);
      }
      this.parseValue(depth + 1);

      const sep = this.current;
      if (sep?.type === ',') {
        this.advance();
        continue;
      }
      if (sep?.type === ']') {
        this.advance();
        return;
      }
      if (sep === null) {
        throw new JsonSyntaxError(`Fin inesperado: falta cerrar con «]» la lista abierta en ${this.where(open.start)}.`, this.endPosition);
      }
      throw new JsonSyntaxError('Falta una coma «,» entre elementos o un corchete de cierre «]».', sep.start);
    }
  }

  /** Posición de la última coma consumida (para señalar comas finales). */
  private lastCommaPosition(fallback: number): number {
    const last = this.tokens[this.tokens.length - 1];
    return last?.type === ',' ? last.start : fallback;
  }

  private where(position: number): string {
    const { line, column } = locate(this.text, position);
    return `la línea ${line}, columna ${column}`;
  }
}

/** Convierte un índice en línea y columna (ambas desde 1). */
export function locate(text: string, position: number): { line: number; column: number; lineText: string } {
  const safe = Math.max(0, Math.min(position, text.length));
  const lineStart = text.lastIndexOf('\n', safe - 1) + 1;
  const lineEndRaw = text.indexOf('\n', safe);
  const lineEnd = lineEndRaw === -1 ? text.length : lineEndRaw;
  let line = 1;
  for (let i = 0; i < lineStart; i++) if (text.charCodeAt(i) === 0x0a) line++;
  return { line, column: safe - lineStart + 1, lineText: text.slice(lineStart, lineEnd).replace(/\r$/, '') };
}

/** Valida el JSON y devuelve sus tokens o el primer error encontrado. */
export function parseJson(text: string): ParseResult {
  try {
    // El constructor ya lee el primer token, así que también puede lanzar errores de sintaxis.
    const parser = new Parser(text);
    parser.parse();
    return { ok: true, tokens: parser.tokens };
  } catch (error) {
    if (error instanceof JsonSyntaxError) {
      const { line, column, lineText } = locate(text, error.position);
      return { ok: false, error: { message: error.message, position: error.position, line, column, lineText } };
    }
    if (error instanceof RangeError) {
      const { line, column, lineText } = locate(text, 0);
      return { ok: false, error: { message: 'El JSON está demasiado anidado para procesarlo.', position: 0, line, column, lineText } };
    }
    throw error;
  }
}

function indentUnit(option: IndentOption): string {
  return option === 'tab' ? '\t' : ' '.repeat(Number(option));
}

/** Embellece el JSON a partir de tokens ya validados, conservando cada valor tal cual. */
export function formatTokens(tokens: Token[], indent: IndentOption): string {
  const unit = indentUnit(indent);
  const out: string[] = [];
  let level = 0;
  const newline = () => '\n' + unit.repeat(level);

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]!;
    switch (token.type) {
      case '{':
      case '[': {
        const close = token.type === '{' ? '}' : ']';
        if (tokens[i + 1]?.type === close) {
          out.push(token.raw + close);
          i++;
        } else {
          level++;
          out.push(token.raw + newline());
        }
        break;
      }
      case '}':
      case ']':
        level--;
        out.push(newline() + token.raw);
        break;
      case ',':
        out.push(',' + newline());
        break;
      case ':':
        out.push(': ');
        break;
      default:
        out.push(token.raw);
    }
  }
  return out.join('') + '\n';
}

/** Compacta el JSON en una sola línea. */
export function minifyTokens(tokens: Token[]): string {
  return tokens.map((t) => t.raw).join('');
}

/** Tamaño en bytes (UTF-8) de un texto. */
export function byteSize(text: string): number {
  return new TextEncoder().encode(text).length;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toLocaleString('es', { maximumFractionDigits: 1 })} KB`;
  return `${(bytes / 1024 / 1024).toLocaleString('es', { maximumFractionDigits: 2 })} MB`;
}

export type HighlightKind = 'key' | 'string' | 'number' | 'literal' | 'punct' | 'plain';

export interface HighlightSegment {
  kind: HighlightKind;
  text: string;
}

const HIGHLIGHT_RE = /("(?:\\.|[^"\\])*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false|null)\b|([{}[\],:])/g;

/** Segmenta JSON ya válido para resaltarlo en la interfaz (RF-15). */
export function highlightSegments(json: string): HighlightSegment[] {
  const segments: HighlightSegment[] = [];
  let last = 0;
  for (const match of json.matchAll(HIGHLIGHT_RE)) {
    const index = match.index;
    if (index > last) segments.push({ kind: 'plain', text: json.slice(last, index) });
    const [, str, colon, num, lit, punct] = match;
    if (str !== undefined) {
      segments.push({ kind: colon ? 'key' : 'string', text: str });
      if (colon) segments.push({ kind: 'punct', text: colon });
    } else if (num !== undefined) segments.push({ kind: 'number', text: num });
    else if (lit !== undefined) segments.push({ kind: 'literal', text: lit });
    else if (punct !== undefined) segments.push({ kind: 'punct', text: punct });
    last = index + match[0].length;
  }
  if (last < json.length) segments.push({ kind: 'plain', text: json.slice(last) });
  return segments;
}

export const SAMPLE_JSON = `{"proyecto":"CodeSplash","version":1.0,"publico":true,"idUsuario":9007199254740993,"herramientas":[{"nombre":"Formateador JSON","familia":"developer","local":true},{"nombre":"Generador de contraseñas","familia":"security","longitudes":[8,16,64]}],"autor":{"pais":null,"idiomas":["es"]}}`;

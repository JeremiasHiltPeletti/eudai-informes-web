/**
 * Ayudas de escritura en los campos de texto libre.
 *
 * - **Tildes:** al terminar una palabra (espacio, signo de puntuación o salto
 *   de línea) se le pone la tilde si le falta y no hay duda de cuál es:
 *   «evaluacion» → «evaluación», «tambien» → «también». Las palabras que
 *   cambian de sentido con o sin tilde («esta/está», «el/él», «si/sí»,
 *   «practica/práctica») no se tocan.
 * - **Mayúscula inicial:** la primera letra del campo va en mayúscula. En el
 *   contenido del informe, también la de cada oración y cada renglón.
 *
 * La corrección se hace como si se hubiera tipeado: Ctrl+Z la deshace y el
 * cursor queda donde estaba.
 */

/* -- Diccionario de tildes ------------------------------------------------- */

/**
 * Palabras que se corrigen tal cual. Sólo palabras que sin tilde no existen o
 * casi no se usan en un informe. Las terminadas en -ión, -logía, -grafía,
 * -patía, -metría y -tomía no hace falta listarlas: las cubren las reglas de
 * más abajo.
 */
const WORDS = [
  // Adverbios y palabras de uso general
  'también', 'después', 'según', 'además', 'través', 'algún', 'ningún', 'común',
  'atrás', 'detrás', 'jamás', 'quizás', 'acá', 'allá', 'ahí', 'aquí', 'allí',
  'así', 'más', 'todavía', 'día', 'días', 'vía', 'vías', 'mejoría', 'mejorías',
  'energía', 'cirugía', 'cirugías', 'cosmiatría', 'área', 'áreas',
  'fácil', 'fáciles', 'difícil', 'difíciles', 'útil', 'útiles', 'débil',
  'débiles', 'ágil', 'ágiles', 'frágil', 'frágiles', 'hábil', 'hábiles',
  'móvil', 'inmóvil', 'número', 'números', 'parámetro', 'parámetros',
  'kilómetro', 'kilómetros', 'centímetro', 'centímetros', 'milímetro',
  'milímetros', 'ángulo', 'ángulos', 'diagnóstico', 'diagnósticos',
  'pronóstico', 'pronósticos', 'específico', 'específicos', 'análisis',
  'hipótesis', 'órtesis', 'prótesis', 'síntoma', 'síntomas', 'síndrome',
  'síndromes', 'láser', 'médula', 'cápsula', 'tendón',
  // Anatomía
  'músculo', 'músculos', 'fémur', 'tórax', 'húmero', 'cúbito', 'peroné',
  'cóccix', 'rótula', 'rótulas', 'vértebra', 'vértebras', 'escápula',
  'escápulas', 'clavícula', 'clavículas', 'bíceps', 'tríceps', 'cuádriceps',
  'glúteo', 'glúteos', 'óseo', 'ósea', 'óseos', 'óseas', 'cutáneo', 'cutánea',
  'subcutáneo', 'subcutánea', 'espontáneo', 'espontánea', 'simultáneo',
  'simultánea', 'momentáneo', 'momentánea',
  // Profesionales
  'kinesiólogo', 'kinesióloga', 'kinesiólogos', 'traumatólogo', 'traumatóloga',
  'neurólogo', 'neuróloga', 'psicólogo', 'psicóloga', 'cardiólogo',
  'cardióloga', 'reumatólogo', 'reumatóloga', 'podólogo', 'podóloga',
  'fonoaudiólogo', 'fonoaudióloga', 'odontólogo', 'odontóloga', 'oftalmólogo',
  'oftalmóloga', 'ginecólogo', 'ginecóloga', 'urólogo', 'uróloga',
  'dermatólogo', 'dermatóloga', 'oncólogo', 'oncóloga', 'neumonólogo',
  'neumonóloga', 'endocrinólogo', 'endocrinóloga', 'médico', 'médica',
  'médicos', 'médicas',
  // Verbos
  'había', 'habían', 'tenía', 'tenían', 'podía', 'podían', 'sentía', 'sentían',
  'refería', 'referían', 'decía', 'quería', 'parecía', 'seguía', 'venía',
  'vivía', 'dormía', 'sufría', 'mantenía', 'comenzó', 'empezó', 'refirió',
  'sintió', 'recibió', 'cumplió', 'asistió', 'sufrió', 'están', 'será',
  'serán', 'podrá', 'podrán', 'deberá', 'deberán', 'tendrá', 'tendrán',
  'estará', 'estarán', 'hará', 'harán', 'habrá', 'habrán', 'continuará',
  'realizará', 'requerirá', 'necesitará',
];

/**
 * Adjetivos que se corrigen en sus cuatro formas (-o, -a, -os, -as). Quedan
 * afuera los que en femenino son también un verbo («práctica», «crítica»,
 * «pública», «específica», «diagnóstica»).
 */
const ADJECTIVES = [
  'clínico', 'físico', 'kinésico', 'terapéutico', 'crónico', 'quirúrgico',
  'ortopédico', 'neurológico', 'traumatológico', 'psicológico', 'fisiológico',
  'patológico', 'reumatológico', 'analgésico', 'básico', 'técnico', 'típico',
  'atípico', 'lógico', 'rítmico', 'aeróbico', 'anaeróbico', 'anatómico',
  'dinámico', 'estático', 'esquelético', 'metabólico', 'sistémico',
  'isquémico', 'tónico', 'hipotónico', 'hipertónico', 'periódico', 'genético',
  'artrósico', 'artrítico', 'reumático', 'pediátrico', 'geriátrico',
  'mecánico', 'biomecánico', 'eléctrico', 'térmico', 'magnético', 'cinético',
  'isocinético', 'simétrico', 'asimétrico', 'isométrico', 'isotónico',
  'ergonómico', 'sintomático', 'asintomático', 'traumático', 'postraumático',
  'característico', 'automático', 'económico', 'óptimo', 'mínimo', 'máximo',
  'último', 'único', 'rápido', 'próximo', 'cómodo', 'incómodo',
];

/** Saca sólo la tilde (no la diéresis ni la ñ). */
function stripAcute(word) {
  return word.normalize('NFD').replace(/́/gu, '').normalize('NFC');
}

/** Clave sin tilde → palabra con tilde, todo en minúscula. */
const ACCENTS = new Map();
for (const word of WORDS) ACCENTS.set(stripAcute(word), word);
for (const adjective of ADJECTIVES) {
  const stem = adjective.slice(0, -1);
  for (const ending of ['o', 'a', 'os', 'as']) {
    ACCENTS.set(stripAcute(stem + ending), stem + ending);
  }
}

/** Terminaciones que siempre llevan tilde («-ción», «-logía», …). */
const SUFFIX_RULES = [
  [/(?<=\p{L}{2})ion$/u, 'ión'],
  [/logia(s?)$/u, 'logía$1'],
  [/grafia(s?)$/u, 'grafía$1'],
  [/patia(s?)$/u, 'patía$1'],
  [/metria(s?)$/u, 'metría$1'],
  [/tomia(s?)$/u, 'tomía$1'],
];

/** Terminan en -ion pero no llevan tilde. */
const ION_EXCEPTIONS = new Set(['guion', 'prion', 'truhan']);

/** Pasa a minúscula y, si hace falta, le pone la tilde. */
function accentLowercase(lower) {
  if (ACCENTS.has(lower)) return ACCENTS.get(lower);
  // Adverbios en -mente: la tilde la pone el adjetivo («rápidamente»).
  if (lower.endsWith('mente') && lower.length > 7) {
    const base = lower.slice(0, -5);
    if (ACCENTS.has(base)) return ACCENTS.get(base) + 'mente';
  }
  if (ION_EXCEPTIONS.has(lower)) return lower;
  for (const [pattern, replacement] of SUFFIX_RULES) {
    if (pattern.test(lower)) return lower.replace(pattern, replacement);
  }
  return lower;
}

/**
 * La palabra con su tilde, respetando mayúsculas, o `null` si no hay nada
 * que corregir (ya tiene tilde, no se conoce o es ambigua).
 *
 * @param {string} word Sólo letras.
 * @returns {string|null}
 */
export function fixAccent(word) {
  // Una palabra que ya tiene alguna tilde se deja como está.
  if (!word || word.length < 2 || word !== stripAcute(word)) return null;

  const lower = word.toLocaleLowerCase('es-AR');
  const fixed = accentLowercase(lower);
  if (fixed === lower) return null;

  // Se calca el uso de mayúsculas: «EVALUACION», «Evaluacion», «evaluacion».
  if (word.length > 1 && word === word.toLocaleUpperCase('es-AR')) {
    return fixed.toLocaleUpperCase('es-AR');
  }
  if (word[0] !== lower[0]) return fixed[0].toLocaleUpperCase('es-AR') + fixed.slice(1);
  return fixed;
}

/* -- Mayúscula inicial ----------------------------------------------------- */

/** Abreviaturas tras las que el punto no cierra la oración. */
const ABBREVIATIONS = new Set([
  'aprox', 'etc', 'ej', 'p', 'pág', 'sr', 'sra', 'srta', 'dr', 'dra', 'lic',
  'klgo', 'klga', 'kgo', 'prof', 'min', 'seg', 'hs', 'hrs', 'cm', 'mm', 'kg',
  'gr', 'n', 'nro', 'nº', 'izq', 'der', 'vs', 'cf', 'aa', 'mp', 'mn',
]);

/**
 * Si la letra que se escribe después de `before` empieza una oración.
 *
 * @param {string} before Todo el texto anterior a la letra.
 * @param {boolean} sentences Si también cuentan las oraciones y los renglones
 *   (contenido del informe) o sólo el comienzo del campo.
 * @returns {boolean}
 */
export function startsSentence(before, sentences) {
  // Los signos de apertura («¿», «¡», comillas, paréntesis) no cuentan:
  // «¿Cómo…», «"Duele…».
  before = before.replace(/[¿¡«"'“‘(\[]+$/u, '');
  if (before.trim() === '') return true;
  if (!sentences) return false;

  // Comienzo de renglón (con o sin sangría, guion o viñeta).
  if (/\n[\s\-–—•*]*$/u.test(before)) return true;

  // Después de «.», «?», «!» o «…» y un espacio (con o sin comillas o
  // paréntesis en el medio).
  const end = before.match(/(\S*?)([.?!…])["'»)\]]*\s+$/u);
  if (!end) return false;
  if (end[2] !== '.') return true;
  const previous = end[1].toLocaleLowerCase('es-AR').replace(/^.*[^\p{L}º]/u, '');
  // «1.» de una lista numerada sí abre oración; «Dr.» o «aprox.» no.
  return !ABBREVIATIONS.has(previous);
}

/* -- Enganche al formulario ------------------------------------------------ */

/** Lo que cierra una palabra al tipearlo. */
const WORD_END = /^[\s.,;:!?)\]}"'»…]$/u;

/**
 * Reemplaza un tramo del texto como si se hubiera tipeado (Ctrl+Z lo
 * deshace) y deja el cursor donde estaba. Los reemplazos tienen el mismo
 * largo que el original, así que la posición no cambia.
 *
 * @param {HTMLInputElement|HTMLTextAreaElement} control
 * @param {number} start
 * @param {number} end
 * @param {string} text
 * @param {number} caret
 */
function replaceRange(control, start, end, text, caret) {
  control.setSelectionRange(start, end);
  let done = false;
  try {
    // Obsoleto, pero es lo único que suma el cambio al historial de deshacer.
    done = document.execCommand('insertText', false, text);
  } catch {
    done = false;
  }
  if (!done || control.value.slice(start, start + text.length) !== text) {
    control.setRangeText(text, start, end);
  }
  control.setSelectionRange(caret, caret);
}

/**
 * Corrige la palabra que termina en `end` (exclusivo), si hace falta.
 *
 * @param {HTMLInputElement|HTMLTextAreaElement} control
 * @param {number} end
 * @param {number} caret
 */
function fixWordBefore(control, end, caret) {
  const match = control.value.slice(0, end).match(/\p{L}+$/u);
  if (!match) return;
  const fixed = fixAccent(match[0]);
  if (!fixed || fixed.length !== match[0].length) return;
  replaceRange(control, end - match[0].length, end, fixed, caret);
}

/**
 * Corrige un tramo de texto entero (lo pegado): tildes en cada palabra y
 * mayúscula al comienzo de cada oración. Devuelve un texto del mismo largo.
 *
 * @param {string} value Todo el valor del campo.
 * @param {number} start Comienzo del tramo (en un borde de palabra).
 * @param {number} end Fin del tramo (en un borde de palabra).
 * @param {boolean} sentences Ver `startsSentence`.
 * @returns {string} El tramo corregido.
 */
export function fixRange(value, start, end, sentences) {
  return value.slice(start, end).replace(/\p{L}+/gu, (word, offset) => {
    const at = start + offset;
    const accented = fixAccent(word);
    let fixed = accented && accented.length === word.length ? accented : word;

    // Basta con mirar el final de lo anterior; con todo el texto, un pegado
    // largo se volvería lento.
    const before = at > 120 ? `x${value.slice(at - 120, at)}` : value.slice(0, at);
    const first = fixed[0];
    const upper = first.toLocaleUpperCase('es-AR');
    if (first !== upper && upper.length === 1 && startsSentence(before, sentences)) {
      fixed = upper + fixed.slice(1);
    }
    return fixed;
  });
}

/** Lo que entra de una vez y no tipeado: pegar, arrastrar, autocompletar. */
const BULK_INPUT = new Set(['insertFromPaste', 'insertFromDrop', 'insertReplacementText', 'insertFromYank']);

/**
 * Activa las ayudas en los campos indicados.
 *
 * @param {HTMLFormElement} form
 * @param {Record<string, { sentences?: boolean }>} fields Campo → opciones.
 */
export function attachAutotext(form, fields) {
  /** Dónde empieza lo que se está pegando, por campo. */
  const pasteStart = new WeakMap();
  form.addEventListener('beforeinput', (event) => {
    const control = event.target;
    if (!BULK_INPUT.has(event.inputType)) return;
    if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)) return;
    if (fields[control.name]) pasteStart.set(control, Math.min(control.selectionStart ?? 0, control.selectionEnd ?? 0));
  });

  form.addEventListener('input', (event) => {
    const control = event.target;
    if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)) return;
    const options = fields[control.name];
    if (!options || event.isComposing) return;

    // Texto pegado: se corrige todo lo que entró, de una vez.
    if (BULK_INPUT.has(event.inputType)) {
      const caret = control.selectionEnd ?? control.value.length;
      let start = pasteStart.get(control) ?? 0;
      pasteStart.delete(control);
      let end = caret;
      // Hasta los bordes de las palabras que tocan los extremos.
      while (start > 0 && /\p{L}/u.test(control.value[start - 1])) start -= 1;
      while (end < control.value.length && /\p{L}/u.test(control.value[end])) end += 1;
      const original = control.value.slice(start, end);
      const fixed = fixRange(control.value, start, end, Boolean(options.sentences));
      if (fixed !== original) replaceRange(control, start, end, fixed, caret);
      return;
    }

    // Sólo con el cursor quieto en un punto (no al reemplazar una selección).
    if (control.selectionStart !== control.selectionEnd) return;
    const caret = control.selectionStart ?? control.value.length;

    const isLineBreak = event.inputType === 'insertLineBreak' || event.inputType === 'insertParagraph';
    const data = event.inputType === 'insertText' ? event.data ?? '' : '';

    // Se terminó una palabra: tilde.
    if (isLineBreak || WORD_END.test(data)) {
      fixWordBefore(control, caret - 1, caret);
      return;
    }

    // Se escribió una letra: mayúscula si abre el campo o una oración.
    if (data.length === 1 && /\p{Ll}/u.test(data)) {
      const before = control.value.slice(0, caret - 1);
      if (startsSentence(before, Boolean(options.sentences))) {
        replaceRange(control, caret - 1, caret, data.toLocaleUpperCase('es-AR'), caret);
      }
    }
  });

  // Al salir del campo: la última palabra (no la siguió ningún espacio) y la
  // primera letra, por si el texto se pegó.
  form.addEventListener(
    'blur',
    (event) => {
      const control = event.target;
      if (!(control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)) return;
      if (!fields[control.name] || !control.value) return;

      const lastWord = control.value.match(/\p{L}+$/u);
      if (lastWord) {
        const fixed = fixAccent(lastWord[0]);
        if (fixed && fixed.length === lastWord[0].length) {
          control.value = control.value.slice(0, -lastWord[0].length) + fixed;
        }
      }
      control.value = control.value.replace(/^(\s*)(\p{Ll})/u, (_, space, letter) =>
        space + letter.toLocaleUpperCase('es-AR'),
      );
    },
    true, // en captura, antes del formateo y el guardado de `app.js`
  );
}

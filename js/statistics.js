// Funciones de cálculo estadístico

/**
 * Calcula la media aritmética
 * @param {number[]} arr - Array de números
 * @returns {number} Media
 */
const mean = arr => arr.reduce((a, b) => a + b, 0) / arr.length;

/**
 * Calcula la mediana
 * @param {number[]} arr - Array de números
 * @returns {number} Mediana
 */
const median = arr => {
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/**
 * Calcula la moda
 * @param {number[]} arr - Array de números
 * @returns {Object} Objeto con modos y frecuencia
 */
const mode = arr => {
  const m = new Map();
  arr.forEach(v => m.set(v, (m.get(v) || 0) + 1));
  const max = Math.max(...m.values());
  const modos = [...m.entries()].filter(([v, f]) => f === max).map(([v]) => v);
  return { modos, frec: max };
};

/**
 * Calcula la varianza
 * @param {number[]} arr - Array de números
 * @param {boolean} sample - Si es muestra (true) o población (false)
 * @returns {number} Varianza
 */
const variance = (arr, sample = false) => {
  const mu = mean(arr);
  const n = arr.length;
  const den = sample ? (n - 1) : n;
  if (den <= 0) return 0;
  return arr.reduce((a, b) => a + (b - mu) ** 2, 0) / den;
};

/**
 * Calcula cuantiles
 * @param {number[]} arr - Array de números
 * @param {number} q - Cuantil (0-1)
 * @returns {number} Valor del cuantil
 */
const quantile = (arr, q) => {
  const s = [...arr].sort((a, b) => a - b);
  const pos = (s.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return s[lo];
  return s[lo] * (hi - pos) + s[hi] * (pos - lo);
};

/**
 * Calcula tabla de frecuencias
 * @param {number[]} arr - Array de números
 * @returns {Object[]} Array de objetos con frecuencias
 */
const frequency = arr => {
  const m = new Map();
  arr.forEach(v => m.set(v, (m.get(v) || 0) + 1));
  const rows = [...m.entries()].sort((a, b) => a[0] - b[0]).map(([valor, fAbs], i, all) => {
    const total = arr.length;
    const fRel = fAbs / total;
    return { valor, fAbs, fRel, fPorc: fRel * 100 };
  });
  let acum = 0;
  rows.forEach(r => {
    acum += r.fAbs;
    r.fAc = acum;
    r.fAcPorc = 100 * acum / arr.length;
  });
  return rows;
};

/**
 * Calcula histograma usando regla de Sturges
 * @param {number[]} arr - Array de números
 * @returns {Object} Objeto con bins y ancho
 */
function histogram(arr) {
  const n = arr.length;
  const k = sturgesBins(n);
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const range = max - min;
  const w = range === 0 ? 1 : range / k;
  
  const bins = Array.from({ length: k }, (_, i) => ({
    i,
    from: min + i * w,
    to: i === k - 1 ? max : min + (i + 1) * w,
    f: 0
  }));
  
  arr.forEach(x => {
    let idx = Math.min(k - 1, Math.floor((x - min) / w));
    if (w === 1 && x === max) idx = k - 1;
    bins[idx].f++;
  });
  
  return { bins, width: w };
}

/**
 * Calcula número de bins usando regla de Sturges
 * @param {number} n - Número de elementos
 * @returns {number} Número de bins
 */
function sturgesBins(n) {
  return Math.max(1, Math.ceil(1 + 3.322 * Math.log10(n)));
}
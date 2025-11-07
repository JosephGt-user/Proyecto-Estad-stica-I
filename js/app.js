// Lógica principal de la aplicación

/**
 * Renderiza las KPIs (medidas principales)
 * @param {number[]} arr - Array de números
 */
function renderKPIs(arr) {
  const n = arr.length;
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const rango = max - min;
  const mu = mean(arr);
  const med = median(arr);
  const { modos, frec } = mode(arr);
  const varP = variance(arr, false);
  const sdP = Math.sqrt(varP);
  const q1 = quantile(arr, .25);
  const q3 = quantile(arr, .75);
  const p90 = quantile(arr, .90);
  
  const html = `
    <div class="item"><h3>Tamaño (n)</h3><div>${n}</div></div>
    <div class="item"><h3>Rango</h3><div>${rango.toFixed(2)}</div></div>
    <div class="item"><h3>Mín / Máx</h3><div>${min} — ${max}</div></div>
    <div class="item"><h3>Media</h3><div>${mu.toFixed(2)}</div></div>
    <div class="item"><h3>Mediana</h3><div>${med}</div></div>
    <div class="item"><h3>Moda(s)</h3><div>${modos.join(', ')}</div></div>
    <div class="item"><h3>Varianza (pobl.)</h3><div>${varP.toFixed(3)}</div></div>
    <div class="item"><h3>Desv. Estándar</h3><div>${sdP.toFixed(3)}</div></div>
    <div class="item"><h3>Q1 / Q3</h3><div>${q1} / ${q3}</div></div>
    <div class="item"><h3>P90</h3><div>${p90}</div></div>
  `;
  
  document.getElementById('kpis').innerHTML = html;
}

/**
 * Renderiza la tabla de frecuencias
 * @param {Object[]} rows - Filas de frecuencias
 */
function renderFreqTable(rows) {
  const total = rows.reduce((a, r) => a + r.fAbs, 0);
  
  const thead = `
    <thead>
      <tr>
        <th>Valor</th>
        <th>f</th>
        <th>F</th>
        <th>f%</th>
        <th>F%</th>
      </tr>
    </thead>`;
  
  const tbody = rows.map(r => `
    <tr>
      <td>${r.valor}</td>
      <td>${r.fAbs}</td>
      <td>${r.fAc}</td>
      <td>${r.fPorc.toFixed(2)}%</td>
      <td>${r.fAcPorc.toFixed(2)}%</td>
    </tr>
  `).join('');
  
  const tfoot = `
    <tfoot>
      <tr>
        <td style="text-align:right;font-weight:800">Total</td>
        <td>${total}</td>
        <td>${total}</td>
        <td>100%</td>
        <td>100%</td>
      </tr>
    </tfoot>`;
  
  document.getElementById('freqTableWrap').innerHTML = `
    <table>
      ${thead}
      <tbody>${tbody}</tbody>
      ${tfoot}
    </table>`;
}

/**
 * Función principal de cálculo
 */
function calcular() {
  const arr = toNums(document.getElementById('datos').value);
  
  // Validar datos
  if (!validateData(arr)) {
    return;
  }
  
  renderKPIs(arr);
  
  const freq = frequency(arr);
  renderFreqTable(freq);
  
  mkBar(freq.map(r => r.valor), freq.map(r => r.fAbs));
  mkPie(freq.map(r => r.valor), freq.map(r => r.fAbs));
  
  const hist = histogram(arr);
  mkHist(hist.bins);
}

/**
 * Limpia toda la aplicación
 */
function limpiar() {
  document.getElementById('datos').value = '';
  document.getElementById('kpis').innerHTML = '';
  document.getElementById('freqTableWrap').innerHTML = '';
  clearMessages();
  clearCharts();
}

// Inicialización de eventos
document.addEventListener('DOMContentLoaded', () => {
  // Validación en tiempo real para evitar entrada de caracteres no numéricos
  document.getElementById('datos').addEventListener('input', function(e) {
    // Permitir solo números, comas, espacios y saltos de línea
    this.value = this.value.replace(/[^0-9, \n]/g, '');
  });

  document.getElementById('btnCalcular').addEventListener('click', calcular);
  document.getElementById('btnLimpiar').addEventListener('click', limpiar);
  document.getElementById('btnImprimir').addEventListener('click', () => window.print());

  // Cálculo inicial con los datos de ejemplo
  calcular();
});
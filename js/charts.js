// Configuración y manejo de gráficos

let barChart, pieChart, histChart;

/**
 * Crea gráfico de barras
 * @param {string[]} labels - Etiquetas
 * @param {number[]} data - Datos
 */
const mkBar = (labels, data) => {
  const ctx = document.getElementById('barChart');
  if (barChart) barChart.destroy();
  
  barChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Frecuencia',
        data,
        backgroundColor: '#22c55e'
      }]
    },
    options: {
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        x: {
          ticks: {
            color: '#cbd5e1'
          }
        },
        y: {
          ticks: {
            color: '#cbd5e1'
          }
        }
      }
    }
  });
};

/**
 * Crea gráfico de pastel
 * @param {string[]} labels - Etiquetas
 * @param {number[]} data - Datos
 */
const mkPie = (labels, data) => {
  const ctx = document.getElementById('pieChart');
  if (pieChart) pieChart.destroy();
  
  // Generar colores para el gráfico de pastel
  const backgroundColors = labels.map((_, i) => {
    const hue = (i * 137.5) % 360; // Distribución dorada de colores
    return `hsl(${hue}, 70%, 50%)`;
  });
  
  pieChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: backgroundColors,
        borderColor: '#1f2937',
        borderWidth: 2
      }]
    },
    options: {
      plugins: {
        legend: {
          labels: {
            color: '#cbd5e1',
            font: { size: 11 }
          }
        }
      }
    }
  });
};

/**
 * Crea histograma
 * @param {Object[]} bins - Bins del histograma
 */
const mkHist = (bins) => {
  const ctx = document.getElementById('histChart');
  if (histChart) histChart.destroy();
  
  const labels = bins.map(b => `${b.from.toFixed(1)}–${b.to.toFixed(1)}`);
  const data = bins.map(b => b.f);
  
  histChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Frecuencia (bin)',
        data,
        backgroundColor: '#3b82f6'
      }]
    },
    options: {
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        x: {
          ticks: {
            color: '#cbd5e1'
          }
        },
        y: {
          ticks: {
            color: '#cbd5e1'
          }
        }
      }
    }
  });
};

/**
 * Limpia todos los gráficos
 */
const clearCharts = () => {
  ['barChart', 'pieChart', 'histChart'].forEach(id => {
    const c = document.getElementById(id).getContext('2d');
    c.clearRect(0, 0, c.canvas.width, c.canvas.height);
  });
  
  if (barChart) barChart.destroy();
  if (pieChart) pieChart.destroy();
  if (histChart) histChart.destroy();
};
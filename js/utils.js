// Utilidades generales

/**
 * Convierte texto a array de números válidos
 * @param {string} txt - Texto con números separados
 * @returns {number[]} Array de números válidos (1-100)
 */
const toNums = (txt) => (txt || "")
  .replace(/\n/g, ' ')
  .split(/[ ,;\t]+/)
  .map(x => x.trim())
  .filter(Boolean)
  .map(Number)
  .filter(n => Number.isFinite(n) && Number.isInteger(n) && n >= 1 && n <= 100);

/**
 * Muestra un mensaje de error
 * @param {string} message - Mensaje a mostrar
 */
const showError = (message) => {
  const errorMessage = document.getElementById('errorMessage');
  const successMessage = document.getElementById('successMessage');
  
  successMessage.style.display = 'none';
  errorMessage.textContent = message;
  errorMessage.style.display = 'block';
};

/**
 * Muestra un mensaje de éxito
 * @param {string} message - Mensaje a mostrar
 */
const showSuccess = (message) => {
  const errorMessage = document.getElementById('errorMessage');
  const successMessage = document.getElementById('successMessage');
  
  errorMessage.style.display = 'none';
  successMessage.textContent = message;
  successMessage.style.display = 'block';
};

/**
 * Limpia todos los mensajes
 */
const clearMessages = () => {
  document.getElementById('errorMessage').style.display = 'none';
  document.getElementById('successMessage').style.display = 'none';
};

/**
 * Valida que el array tenga al menos 21 elementos
 * @param {number[]} arr - Array de números
 * @returns {boolean} true si es válido
 */
const validateData = (arr) => {
  if (arr.length < 21) {
    showError(`Error: Se requieren al menos 21 datos. Actualmente tienes ${arr.length} datos válidos.`);
    return false;
  }
  
  const totalInput = document.getElementById('datos').value
    .replace(/\n/g, ' ')
    .split(/[ ,;\t]+/)
    .map(x => x.trim())
    .filter(Boolean)
    .map(Number)
    .filter(n => Number.isFinite(n)).length;
  
  const invalidos = totalInput - arr.length;
  
  if (invalidos > 0) {
    showSuccess(`Éxito: ${arr.length} datos válidos (1-100) cargados. Se ignoraron ${invalidos} valores fuera del rango.`);
  } else {
    showSuccess(`Éxito: ${arr.length} datos válidos cargados.`);
  }
  
  return true;
};
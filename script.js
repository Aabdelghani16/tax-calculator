let expression = '';

const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');

function append(value) {
  expression = buildExpression(expression, value);
  expressionEl.textContent = formatExpression(expression);
  previewResult();
}

function previewResult() {
  const value = evaluateExpression(expression);
  if (value !== null) {
    resultEl.textContent = value;
  }
}

function calculate() {
  if (!expression) return;
  const value = evaluateExpression(expression);
  if (value === null) {
    resultEl.textContent = 'Erreur';
    expression = '';
    expressionEl.textContent = '';
    return;
  }
  expressionEl.textContent = formatExpression(expression) + ' =';
  expression = String(value);
  resultEl.textContent = value;
}

function clearAll() {
  expression = '';
  expressionEl.textContent = '';
  resultEl.textContent = '0';
}

function deleteLast() {
  expression = expression.slice(0, -1);
  expressionEl.textContent = formatExpression(expression);
  if (expression) {
    previewResult();
  } else {
    resultEl.textContent = '0';
  }
}

function getTvaRate() {
  const input = document.getElementById('tva-input');
  const rate = parseFloat(input.value);
  return isFinite(rate) && rate >= 0 ? rate : 20;
}

function getCurrentValue() {
  const val = parseFloat(resultEl.textContent);
  return isFinite(val) ? val : null;
}

function calcHT() {
  const value = getCurrentValue();
  if (value === null) return;
  const rate = getTvaRate();
  const ht = calcHTValue(value, rate);
  if (ht === null) return;
  expressionEl.textContent = `${value} ÷ (1 + ${rate}%) =`;
  expression = String(ht);
  resultEl.textContent = ht;
}

function calcTTC() {
  const value = getCurrentValue();
  if (value === null) return;
  const rate = getTvaRate();
  const ttc = calcTTCValue(value, rate);
  if (ttc === null) return;
  expressionEl.textContent = `${value} × (1 + ${rate}%) =`;
  expression = String(ttc);
  resultEl.textContent = ttc;
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') append(e.key);
  else if (e.key === '.') append('.');
  else if (e.key === '+') append('+');
  else if (e.key === '-') append('-');
  else if (e.key === '*') append('*');
  else if (e.key === '/') { e.preventDefault(); append('/'); }
  else if (e.key === '%') append('%');
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Backspace') deleteLast();
  else if (e.key === 'Escape') clearAll();
});

function roundValue(value) {
  return Math.round(value * 1e10) / 1e10;
}

function formatExpression(expr) {
  return expr
    .replace(/\*/g, ' × ')
    .replace(/\//g, ' ÷ ')
    .replace(/\+/g, ' + ')
    .replace(/-/g, ' − ');
}

function evaluateExpression(expr) {
  if (!expr) return null;
  try {
    const raw = expr.replace(/%/g, '/100');
    const value = Function('"use strict"; return (' + raw + ')')();
    return isFinite(value) ? roundValue(value) : null;
  } catch {
    return null;
  }
}

function calcHTValue(value, rate) {
  if (!isFinite(value) || !isFinite(rate) || rate < 0) return null;
  return roundValue(value / (1 + rate / 100));
}

function calcTTCValue(value, rate) {
  if (!isFinite(value) || !isFinite(rate) || rate < 0) return null;
  return roundValue(value * (1 + rate / 100));
}

function buildExpression(current, value) {
  const operators = ['+', '-', '*', '/'];
  const lastChar = current.slice(-1);

  if (operators.includes(value) && operators.includes(lastChar)) {
    current = current.slice(0, -1);
  }

  if (value === '.') {
    const parts = current.split(/[+\-*/]/);
    const segment = parts[parts.length - 1];
    if (segment.includes('.')) return current;
  }

  return current + value;
}

if (typeof module !== 'undefined') {
  module.exports = { roundValue, formatExpression, evaluateExpression, calcHTValue, calcTTCValue, buildExpression };
}

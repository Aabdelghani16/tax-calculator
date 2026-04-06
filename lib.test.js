const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { roundValue, formatExpression, evaluateExpression, calcHTValue, calcTTCValue, buildExpression } = require('./lib.js');

describe('roundValue', () => {
  test('arrondit les flottants à 10 décimales', () => {
    assert.equal(roundValue(0.1 + 0.2), 0.3);
  });

  test('laisse les entiers intacts', () => {
    assert.equal(roundValue(42), 42);
  });

  test('gère les négatifs flottants', () => {
    assert.equal(roundValue(-0.1 - 0.2), -0.3);
  });
});

describe('formatExpression', () => {
  test('remplace * par ×', () => {
    assert.equal(formatExpression('3*4'), '3 × 4');
  });

  test('remplace / par ÷', () => {
    assert.equal(formatExpression('10/2'), '10 ÷ 2');
  });

  test('formate une expression complète', () => {
    assert.equal(formatExpression('3+4*2-1/5'), '3 + 4 × 2 − 1 ÷ 5');
  });
});

describe('evaluateExpression', () => {
  test('addition', () => {
    assert.equal(evaluateExpression('2+3'), 5);
  });

  test('soustraction', () => {
    assert.equal(evaluateExpression('10-4'), 6);
  });

  test('multiplication', () => {
    assert.equal(evaluateExpression('6*7'), 42);
  });

  test('division', () => {
    assert.equal(evaluateExpression('10/4'), 2.5);
  });

  test('pourcentage', () => {
    assert.equal(evaluateExpression('200%'), 2);
    assert.equal(evaluateExpression('100*20%'), 20);
  });

  test('expression vide retourne null', () => {
    assert.equal(evaluateExpression(''), null);
  });

  test('division par zéro retourne null', () => {
    assert.equal(evaluateExpression('5/0'), null);
  });

  test('expression invalide retourne null', () => {
    assert.equal(evaluateExpression('2+'), null);
    assert.equal(evaluateExpression('abc'), null);
  });

  test('respecte la priorité des opérations', () => {
    assert.equal(evaluateExpression('2+3*4'), 14);
  });

  test('corrige les flottants', () => {
    assert.equal(evaluateExpression('0.1+0.2'), 0.3);
  });
});

describe('calcHTValue', () => {
  test('HT depuis TTC à 20%', () => {
    assert.equal(calcHTValue(1200, 20), 1000);
  });

  test('HT depuis TTC à 10%', () => {
    assert.equal(calcHTValue(110, 10), 100);
  });

  test('HT depuis TTC à 5.5%', () => {
    assert.equal(calcHTValue(105.5, 5.5), roundValue(105.5 / 1.055));
  });

  test('taux 0% retourne la même valeur', () => {
    assert.equal(calcHTValue(100, 0), 100);
  });

  test('valeur invalide retourne null', () => {
    assert.equal(calcHTValue(NaN, 20), null);
    assert.equal(calcHTValue(100, NaN), null);
  });

  test('taux négatif retourne null', () => {
    assert.equal(calcHTValue(100, -5), null);
  });
});

describe('calcTTCValue', () => {
  test('TTC depuis HT à 20%', () => {
    assert.equal(calcTTCValue(1000, 20), 1200);
  });

  test('TTC depuis HT à 10%', () => {
    assert.equal(calcTTCValue(100, 10), 110);
  });

  test('TTC depuis HT à 5.5%', () => {
    assert.equal(calcTTCValue(100, 5.5), 105.5);
  });

  test('taux 0% retourne la même valeur', () => {
    assert.equal(calcTTCValue(100, 0), 100);
  });

  test('valeur invalide retourne null', () => {
    assert.equal(calcTTCValue(NaN, 20), null);
    assert.equal(calcTTCValue(100, NaN), null);
  });

  test('taux négatif retourne null', () => {
    assert.equal(calcTTCValue(100, -5), null);
  });
});

describe('buildExpression', () => {
  test('ajoute un chiffre', () => {
    assert.equal(buildExpression('12', '3'), '123');
  });

  test('ajoute un opérateur', () => {
    assert.equal(buildExpression('12', '+'), '12+');
  });

  test('remplace un opérateur par un autre', () => {
    assert.equal(buildExpression('12+', '*'), '12*');
  });

  test('empêche deux points dans le même nombre', () => {
    assert.equal(buildExpression('1.5', '.'), '1.5');
  });

  test('autorise un point après un opérateur', () => {
    assert.equal(buildExpression('1.5+', '.'), '1.5+.');
  });

  test('expression vide + chiffre', () => {
    assert.equal(buildExpression('', '5'), '5');
  });
});

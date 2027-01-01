'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { countDigits } = require('../src/countDigits');

test('returns 0 for the empty string', () => {
  assert.equal(countDigits(''), 0);
});

test('counts digits mixed with letters', () => {
  assert.equal(countDigits('a1b22'), 3);
});

test('returns 0 when there are no digits', () => {
  assert.equal(countDigits('no digits'), 0);
});

test('counts every ASCII digit', () => {
  assert.equal(countDigits('0123456789'), 10);
});

test('does not count non-ASCII digits', () => {
  assert.equal(countDigits('\u0663\uFF11\u00B2'), 0);
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => countDigits(42), TypeError);
  assert.throws(() => countDigits(null), TypeError);
  assert.throws(() => countDigits(undefined), TypeError);
});

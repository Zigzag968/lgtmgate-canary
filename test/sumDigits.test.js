'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { sumDigits } = require('../src/sumDigits');

test('sums the digits of the issue example', () => {
  assert.equal(sumDigits('a1b2c3'), 6);
});

test('counts each digit separately', () => {
  assert.equal(sumDigits('a12'), 3);
});

test('returns 0 for the empty string', () => {
  assert.equal(sumDigits(''), 0);
});

test('returns 0 when there are no digits', () => {
  assert.equal(sumDigits('no digits'), 0);
});

test('sums every ASCII digit', () => {
  assert.equal(sumDigits('0123456789'), 45);
});

test('ignores non-ASCII digits', () => {
  assert.equal(sumDigits('\u0663\uFF11\u00B2'), 0);
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => sumDigits(42), TypeError);
  assert.throws(() => sumDigits(null), TypeError);
  assert.throws(() => sumDigits(undefined), TypeError);
});

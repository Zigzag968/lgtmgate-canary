'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { countConsonants } = require('../src/countConsonants');

test('returns 0 for the empty string', () => {
  assert.equal(countConsonants(''), 0);
});

test('counts consonants in a simple word', () => {
  assert.equal(countConsonants('Hello'), 3);
});

test('returns 0 when there are no consonants', () => {
  assert.equal(countConsonants('aeiouAEIOU'), 0);
});

test('counts both cases', () => {
  assert.equal(countConsonants('abcdefghijklmnopqrstuvwxyz'), 21);
  assert.equal(countConsonants('ABCDEFGHIJKLMNOPQRSTUVWXYZ'), 21);
});

test('counts "y" as a consonant', () => {
  assert.equal(countConsonants('yY'), 2);
  assert.equal(countConsonants('RHYTHM'), 6);
});

test('ignores digits, punctuation and non-ASCII letters', () => {
  assert.equal(countConsonants('123 !?.,-_'), 0);
  assert.equal(countConsonants('é ç ñ \u017F\u212A'), 0);
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => countConsonants(42), TypeError);
  assert.throws(() => countConsonants(null), TypeError);
  assert.throws(() => countConsonants(undefined), TypeError);
});

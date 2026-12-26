'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { swapCase } = require('../src/swapCase');

test('swaps upper-case and lower-case letters', () => {
  assert.equal(swapCase('Hello World'), 'hELLO wORLD');
});

test('leaves digits, punctuation and whitespace unchanged', () => {
  assert.equal(swapCase('42, !?\t\n-_'), '42, !?\t\n-_');
});

test('swaps accented letters', () => {
  assert.equal(swapCase('Éàç'), 'éÀÇ');
});

test('expands sharp s to SS', () => {
  assert.equal(swapCase('ß'), 'SS');
});

test('leaves a cased symbol that is not a letter unchanged', () => {
  assert.equal(swapCase('Ⓐ'), 'Ⓐ');
});

test('keeps astral code points whole', () => {
  assert.equal(swapCase('𝐀😀a'), '𝐀😀A');
});

test('returns an empty string for an empty string', () => {
  assert.equal(swapCase(''), '');
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => swapCase(42), TypeError);
  assert.throws(() => swapCase(null), TypeError);
  assert.throws(() => swapCase(undefined), TypeError);
});

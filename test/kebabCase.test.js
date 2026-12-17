'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { kebabCase } = require('../src/kebabCase');

test('joins lowercased words with hyphens', () => {
  assert.equal(kebabCase('Hello World'), 'hello-world');
});

test('collapses mixed whitespace and punctuation', () => {
  assert.equal(kebabCase('a \t b!!c'), 'a-b-c');
});

test('trims leading and trailing separators', () => {
  assert.equal(kebabCase('  --Hello, World!  '), 'hello-world');
});

test('keeps digits', () => {
  assert.equal(kebabCase('Route 66 v2'), 'route-66-v2');
});

test('keeps accented letters', () => {
  assert.equal(kebabCase('Crème Brûlée'), 'crème-brûlée');
});

test('returns empty string for empty or separator-only input', () => {
  assert.equal(kebabCase(''), '');
  assert.equal(kebabCase(' - !! _ '), '');
});

test('throws TypeError for non-string input', () => {
  assert.throws(() => kebabCase(42), TypeError);
  assert.throws(() => kebabCase(null), TypeError);
});

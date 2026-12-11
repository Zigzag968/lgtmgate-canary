'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { titleCase } = require('../src/titleCase');

test('capitalizes each of several words', () => {
  assert.equal(titleCase('hello world'), 'Hello World');
});

test('lower-cases the rest of each word', () => {
  assert.equal(titleCase('hELLO wORLD'), 'Hello World');
});

test('handles a single word', () => {
  assert.equal(titleCase('hello'), 'Hello');
});

test('preserves leading, trailing and repeated whitespace', () => {
  assert.equal(titleCase('  a  b '), '  A  B ');
  assert.equal(titleCase('hELLO  wORLD'), 'Hello  World');
});

test('returns an empty string for an empty string', () => {
  assert.equal(titleCase(''), '');
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => titleCase(42), TypeError);
  assert.throws(() => titleCase(null), TypeError);
  assert.throws(() => titleCase(undefined), TypeError);
});

test('upper-cases an accented or astral first letter', () => {
  assert.equal(titleCase('élan'), 'Élan');
  assert.equal(titleCase('\u{10428}bc'), '\u{10400}bc');
});

'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { squeezeSpaces } = require('../src/squeezeSpaces');

test('squeezes runs of spaces inside the text', () => {
  assert.equal(squeezeSpaces('a  b     c'), 'a b c');
});

test('keeps leading and trailing runs as one space', () => {
  assert.equal(squeezeSpaces('   a   '), ' a ');
});

test('leaves single spaces unchanged', () => {
  assert.equal(squeezeSpaces('one two three'), 'one two three');
});

test('leaves tabs and newlines untouched', () => {
  assert.equal(squeezeSpaces('a \t\t  b\n\nc'), 'a \t\t b\n\nc');
});

test('returns an empty string for an empty string', () => {
  assert.equal(squeezeSpaces(''), '');
});

test('returns one space for spaces only', () => {
  assert.equal(squeezeSpaces('   '), ' ');
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => squeezeSpaces(42), TypeError);
  assert.throws(() => squeezeSpaces(null), TypeError);
  assert.throws(() => squeezeSpaces(undefined), TypeError);
});

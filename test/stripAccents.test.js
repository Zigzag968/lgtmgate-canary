'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { stripAccents } = require('../src/stripAccents');

test('removes the accents of a phrase', () => {
  assert.equal(stripAccents('Crème brûlée à Noël'), 'Creme brulee a Noel');
});

test('maps each accented letter to its base letter, stacked accents included', () => {
  assert.equal(stripAccents('é à ç Å ế'), 'e a c A e');
});

test('handles decomposed input', () => {
  assert.equal(stripAccents('é'), 'e');
});

test('keeps characters that have no base letter', () => {
  assert.equal(stripAccents('ø ß œ Æ'), 'ø ß œ Æ');
});

test('keeps characters without an accent code point for code point', () => {
  // U+212A (Kelvin sign), kana with a voicing mark, a Hangul syllable, an emoji.
  const text = 'K が 한 \u{1F600}';
  assert.equal(stripAccents(text), text);
});

test('returns the empty string for the empty string', () => {
  assert.equal(stripAccents(''), '');
});

test('rejects a non-string value with TypeError', () => {
  for (const value of [42, null, undefined, {}, ['a']]) {
    assert.throws(() => stripAccents(value), TypeError);
  }
});

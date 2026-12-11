'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { truncateWords } = require('../src/truncateWords');

test('cuts to n words and appends an ellipsis', () => {
  assert.equal(truncateWords('one two three four', 2), 'one two…');
});

test('exactly n words is returned unchanged', () => {
  assert.equal(truncateWords('one two', 2), 'one two');
});

test('fewer than n words is returned unchanged', () => {
  assert.equal(truncateWords('one two', 5), 'one two');
});

test('n = 1 keeps a single word', () => {
  assert.equal(truncateWords('one two', 1), 'one…');
});

test('original whitespace is preserved when nothing is cut', () => {
  assert.equal(truncateWords('  a  b ', 5), '  a  b ');
});

test('mixed whitespace is normalised when cutting', () => {
  assert.equal(truncateWords('  a   b\tc\nd ', 3), 'a b c…');
});

test('empty and whitespace-only strings are returned unchanged', () => {
  assert.equal(truncateWords('', 3), '');
  assert.equal(truncateWords(' \t\n ', 3), ' \t\n ');
});

test('throws RangeError when n is not a positive integer', () => {
  for (const n of [0, -1, 1.5, NaN, '3', Infinity]) {
    assert.throws(() => truncateWords('a b', n), RangeError, String(n));
  }
});

test('throws TypeError when str is not a string', () => {
  for (const s of [null, 42, undefined]) {
    assert.throws(() => truncateWords(s, 1), TypeError, String(s));
  }
});

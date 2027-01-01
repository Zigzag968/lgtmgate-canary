'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { longestWord } = require('../src/longestWord');

test('returns the longest word', () => {
  assert.equal(longestWord('a bbb cc'), 'bbb');
});

test('returns the first word on a tie', () => {
  assert.equal(longestWord('aa bb'), 'aa');
});

test('splits on any whitespace, ignoring leading and trailing whitespace', () => {
  assert.equal(longestWord(' \ta\nbbb\t cc '), 'bbb');
});

test('returns an empty string when there is no word', () => {
  assert.equal(longestWord(''), '');
  assert.equal(longestWord('   '), '');
});

test('counts length in code points, not UTF-16 units', () => {
  assert.equal(longestWord('😀😀 abc'), 'abc');
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => longestWord(null), TypeError);
  assert.throws(() => longestWord(undefined), TypeError);
  assert.throws(() => longestWord(42), TypeError);
});

'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { truncateMiddle } = require('../src/truncateMiddle');

test('returns text unchanged when shorter than max', () => {
  assert.equal(truncateMiddle('abc', 10), 'abc');
});

test('returns text unchanged when exactly max code points', () => {
  assert.equal(truncateMiddle('abc', 3), 'abc');
});

test('splits evenly around the ellipsis', () => {
  assert.equal(truncateMiddle('abcdefghij', 5), 'ab…ij');
});

test('gives the start the extra code point on an odd split', () => {
  assert.equal(truncateMiddle('abcdefghij', 6), 'abc…ij');
});

test('keeps no tail when max is 2', () => {
  assert.equal(truncateMiddle('abcdefghij', 2), 'a…');
});

test('max of 1 yields only the ellipsis', () => {
  assert.equal(truncateMiddle('abcdefghij', 1), '…');
});

test('does not trim whitespace around the cut', () => {
  assert.equal(truncateMiddle('ab   cdef', 7), 'ab …def');
});

test('counts code points, not UTF-16 units', () => {
  assert.equal(truncateMiddle('😀😁😂🤣😃', 3), '😀…😃');
});

test('rejects invalid max with RangeError', () => {
  for (const bad of [0, -1, 1.5, NaN, Infinity, '3', undefined]) {
    assert.throws(() => truncateMiddle('abc', bad), RangeError, String(bad));
  }
});

test('rejects non-string text with TypeError', () => {
  for (const bad of [null, 42, undefined]) {
    assert.throws(() => truncateMiddle(bad, 3), TypeError, String(bad));
  }
});

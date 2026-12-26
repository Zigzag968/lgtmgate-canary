'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chunk } = require('../src/chunk');

test('puts the remainder in the last sub-array', () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});

test('splits evenly when length is a multiple of size', () => {
  assert.deepEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
});

test('returns a single sub-array when size exceeds length', () => {
  assert.deepEqual(chunk([1, 2], 5), [[1, 2]]);
});

test('returns an empty array for an empty array', () => {
  assert.deepEqual(chunk([], 3), []);
});

test('does not mutate the input array', () => {
  const items = [1, 2, 3];
  chunk(items, 2);
  assert.deepEqual(items, [1, 2, 3]);
});

test('rejects invalid size with RangeError', () => {
  for (const bad of [0, -1, 1.5, NaN, Infinity, '2', undefined]) {
    assert.throws(() => chunk([1], bad), RangeError, String(bad));
  }
});

test('rejects non-array items with TypeError', () => {
  for (const bad of [null, undefined, 42, 'abc', { length: 1 }]) {
    assert.throws(() => chunk(bad, 2), TypeError, String(bad));
  }
});

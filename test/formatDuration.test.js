'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { formatDuration } = require('../src/formatDuration');

test('formats hours, minutes and seconds', () => {
  assert.equal(formatDuration(3661), '1h 1m 1s');
});

test('omits zero units', () => {
  assert.equal(formatDuration(3600), '1h');
  assert.equal(formatDuration(61), '1m 1s');
});

test('uses days as the largest unit', () => {
  assert.equal(formatDuration(90000), '1d 1h');
  assert.equal(formatDuration(8 * 86400), '8d');
});

test('returns 0s for zero', () => {
  assert.equal(formatDuration(0), '0s');
});

test('rejects non-number input with TypeError', () => {
  assert.throws(() => formatDuration('60'), TypeError);
  assert.throws(() => formatDuration(null), TypeError);
  assert.throws(() => formatDuration(undefined), TypeError);
});

test('rejects negative, decimal and non-finite numbers with RangeError', () => {
  for (const value of [-1, 1.5, NaN, Infinity, -Infinity]) {
    assert.throws(() => formatDuration(value), RangeError);
  }
});

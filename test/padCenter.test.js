'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { padCenter } = require('../src/padCenter');

test('splits an even gap equally', () => {
  assert.equal(padCenter('ab', 6), '  ab  ');
});

test('puts the extra character of an odd gap on the right', () => {
  assert.equal(padCenter('ab', 5), ' ab  ');
});

test('pads with a space by default', () => {
  assert.equal(padCenter('a', 3), ' a ');
});

test('pads with a custom fill', () => {
  assert.equal(padCenter('ab', 7, '*'), '**ab***');
});

test('returns text unchanged when exactly width', () => {
  assert.equal(padCenter('abc', 3), 'abc');
});

test('returns text unchanged when longer than width', () => {
  assert.equal(padCenter('abcd', 2), 'abcd');
});

test('pads an empty text', () => {
  assert.equal(padCenter('', 3, '-'), '---');
});

test('returns text unchanged when width is 0', () => {
  assert.equal(padCenter('', 0), '');
  assert.equal(padCenter('a', 0), 'a');
});

test('counts code points, not UTF-16 units', () => {
  assert.equal(padCenter('😀', 3, '😁'), '😁😀😁');
});

test('rejects non-string text with TypeError', () => {
  for (const bad of [null, 42, undefined]) {
    assert.throws(() => padCenter(bad, 3), TypeError, String(bad));
  }
});

test('rejects non-string fill with TypeError', () => {
  for (const bad of [null, 1]) {
    assert.throws(() => padCenter('a', 3, bad), TypeError, String(bad));
  }
});

test('rejects invalid width with RangeError', () => {
  for (const bad of [-1, 1.5, NaN, Infinity, '3', undefined]) {
    assert.throws(() => padCenter('a', bad), RangeError, String(bad));
  }
});

test('rejects a fill that is not one code point with RangeError', () => {
  for (const bad of ['', 'ab', '😀😁']) {
    assert.throws(() => padCenter('a', 3, bad), RangeError, JSON.stringify(bad));
  }
});

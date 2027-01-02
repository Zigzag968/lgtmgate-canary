'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { countUpperCase } = require('../src/countUpperCase');

test('counts the capitals of the issue example', () => {
  assert.equal(countUpperCase('AbC d'), 2);
});

test('returns 0 for the empty string', () => {
  assert.equal(countUpperCase(''), 0);
});

test('returns 0 when there are no capitals', () => {
  assert.equal(countUpperCase('abc d 123 !'), 0);
});

test('counts every ASCII capital', () => {
  assert.equal(countUpperCase('ABCDEFGHIJKLMNOPQRSTUVWXYZ'), 26);
});

test('does not count non-ASCII capitals', () => {
  assert.equal(countUpperCase('\u00C9\u0391\uFF21@['), 0);
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => countUpperCase(42), TypeError);
  assert.throws(() => countUpperCase(null), TypeError);
  assert.throws(() => countUpperCase(undefined), TypeError);
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { snakeCase } = require('../src/snakeCase');

test('converts words separated by spaces and hyphens', () => {
  assert.equal(snakeCase('Hello World foo-bar'), 'hello_world_foo_bar');
});

test('lowercases a single word', () => {
  assert.equal(snakeCase('Hello'), 'hello');
});

test('collapses mixed separators without leading or trailing underscores', () => {
  assert.equal(snakeCase('  --Hello \t_ World!!  foo__bar.. '), 'hello_world_foo_bar');
});

test('keeps digits', () => {
  assert.equal(snakeCase('Version 2 beta'), 'version_2_beta');
});

test('returns an empty string for empty or separator-only input', () => {
  assert.equal(snakeCase(''), '');
  assert.equal(snakeCase(' - _ . '), '');
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => snakeCase(42), TypeError);
  assert.throws(() => snakeCase(null), TypeError);
  assert.throws(() => snakeCase(undefined), TypeError);
});

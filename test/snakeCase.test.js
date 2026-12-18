'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { snakeCase } = require('../src/snakeCase');

test('lowercases and joins words with underscores', () => {
  assert.equal(snakeCase('Hello World'), 'hello_world');
});

test('treats hyphens and spaces as separators', () => {
  assert.equal(snakeCase('foo-bar baz'), 'foo_bar_baz');
});

test('lowercases a single word', () => {
  assert.equal(snakeCase('HELLO'), 'hello');
});

test('collapses mixed, repeated, leading and trailing separators', () => {
  assert.equal(snakeCase('--a__B  c-'), 'a_b_c');
});

test('returns an empty string for empty or whitespace-only input', () => {
  assert.equal(snakeCase(''), '');
  assert.equal(snakeCase('  '), '');
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => snakeCase(42), TypeError);
  assert.throws(() => snakeCase(null), TypeError);
  assert.throws(() => snakeCase(undefined), TypeError);
});

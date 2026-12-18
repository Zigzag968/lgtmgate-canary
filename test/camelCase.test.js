'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { camelCase } = require('../src/camelCase');

test('camelCase joins space-separated words', () => {
  assert.equal(camelCase('hello world'), 'helloWorld');
});

test('camelCase splits on hyphens and underscores', () => {
  assert.equal(camelCase('Foo-bar_baz'), 'fooBarBaz');
});

test('camelCase lowercases the rest of each word', () => {
  assert.equal(camelCase('HELLO WORLD'), 'helloWorld');
});

test('camelCase drops repeated, leading and trailing separators', () => {
  assert.equal(camelCase('  --a__b  '), 'aB');
});

test('camelCase returns "" for empty or separator-only input', () => {
  assert.equal(camelCase(''), '');
  assert.equal(camelCase('   '), '');
  assert.equal(camelCase('-_ '), '');
});

test('camelCase lowercases a single word', () => {
  assert.equal(camelCase('Hello'), 'hello');
});

test('camelCase throws TypeError for non-strings', () => {
  for (const value of [42, null, undefined, {}, ['a']]) {
    assert.throws(() => camelCase(value), TypeError);
  }
});

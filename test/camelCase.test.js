'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { camelCase } = require('../src/camelCase');

test('lowercases the first word and capitalizes each later word', () => {
  assert.equal(camelCase('Hello world'), 'helloWorld');
  assert.equal(camelCase('HELLO WORLD'), 'helloWorld');
  assert.equal(camelCase('fooBar'), 'foobar');
});

test('treats any character other than an ASCII letter or digit as a separator', () => {
  assert.equal(camelCase('  FOO_bar--BAZ!  '), 'fooBarBaz');
  assert.equal(camelCase('café au lait'), 'cafAuLait');
});

test('keeps digits as part of words', () => {
  assert.equal(camelCase('version 2 BETA'), 'version2Beta');
  assert.equal(camelCase('a 2ND b'), 'a2ndB');
});

test('returns an empty string when there is no letter or digit', () => {
  assert.equal(camelCase(''), '');
  assert.equal(camelCase(' -_. '), '');
  assert.equal(camelCase('éà'), '');
});

test('rejects a non-string value with TypeError', () => {
  for (const value of [42, null, undefined, {}, ['a']]) {
    assert.throws(() => camelCase(value), TypeError);
  }
});

'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { kebabCase } = require('../src/kebabCase');

test('splits on whitespace', () => {
  assert.equal(kebabCase('Hello World'), 'hello-world');
  assert.equal(kebabCase('a\tb\nc'), 'a-b-c');
});

test('splits on underscores and hyphens', () => {
  assert.equal(kebabCase('foo_bar'), 'foo-bar');
  assert.equal(kebabCase('Foo-Bar'), 'foo-bar');
});

test('splits on a lower-to-upper case change', () => {
  assert.equal(kebabCase('helloWorld'), 'hello-world');
  assert.equal(kebabCase('aBcD'), 'a-bc-d');
  assert.equal(kebabCase('parseXML'), 'parse-xml');
  assert.equal(kebabCase('caféAuLait'), 'café-au-lait');
});

test('splits on no other boundary and keeps other characters', () => {
  assert.equal(kebabCase('XMLParser'), 'xmlparser');
  assert.equal(kebabCase('v2Api'), 'v2api');
  assert.equal(kebabCase('hello, world!'), 'hello,-world!');
});

test('leaves no hyphen at either end and never two in a row', () => {
  assert.equal(kebabCase(' __Hello -- World-_ '), 'hello-world');
  assert.equal(kebabCase(' _- '), '');
});

test('returns an empty string for an empty string', () => {
  assert.equal(kebabCase(''), '');
});

test('rejects non-string input with TypeError', () => {
  for (const value of [42, undefined, null, ['a']]) {
    assert.throws(() => kebabCase(value), TypeError);
  }
});

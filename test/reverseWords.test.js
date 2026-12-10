'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { reverseWords } = require('../src/reverseWords');

test('reverses the order of several words', () => {
  assert.equal(reverseWords('one two three'), 'three two one');
});

test('leaves a single word unchanged', () => {
  assert.equal(reverseWords('hello'), 'hello');
});

test('collapses leading, trailing and repeated whitespace to single spaces', () => {
  assert.equal(reverseWords('  one \t two\n\nthree  '), 'three two one');
});

test('returns an empty string for an empty string', () => {
  assert.equal(reverseWords(''), '');
});

test('returns an empty string for whitespace only', () => {
  assert.equal(reverseWords(' \t\n '), '');
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => reverseWords(42), TypeError);
  assert.throws(() => reverseWords(null), TypeError);
  assert.throws(() => reverseWords(undefined), TypeError);
});

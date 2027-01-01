'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { countSentences } = require('../src/countSentences');

test('returns 0 for an empty string', () => {
  assert.equal(countSentences(''), 0);
});

test('counts sentences ending with different marks', () => {
  assert.equal(countSentences('Hi. Bye!'), 2);
});

test('treats a run of marks as one separator', () => {
  assert.equal(countSentences('Wait... what?!'), 2);
});

test('counts text without punctuation as one sentence', () => {
  assert.equal(countSentences('no punctuation'), 1);
});

test('ignores segments that are empty or whitespace only', () => {
  assert.equal(countSentences('Hi. \n'), 1);
  assert.equal(countSentences(' \t\n '), 0);
  assert.equal(countSentences('?!...'), 0);
});

test('rejects non-string input with TypeError', () => {
  assert.throws(() => countSentences(42), TypeError);
  assert.throws(() => countSentences(null), TypeError);
  assert.throws(() => countSentences(undefined), TypeError);
});

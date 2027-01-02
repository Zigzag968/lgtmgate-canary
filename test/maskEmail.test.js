'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { maskEmail } = require('../src/maskEmail');

test('keeps the first letter and the domain', () => {
  assert.equal(maskEmail('alice@example.com'), 'a***@example.com');
});

test('uses three asterisks for a one-character local part', () => {
  assert.equal(maskEmail('b@example.com'), 'b***@example.com');
});

test('uses three asterisks for a long local part', () => {
  assert.equal(maskEmail('abcdefghijklmnopqrstuvwxyz@example.com'), 'a***@example.com');
});

test('keeps a subdomain whole', () => {
  assert.equal(maskEmail('b@sub.example.org'), 'b***@sub.example.org');
});

test('keeps an emoji first character as one code point', () => {
  assert.equal(maskEmail('😀x@example.com'), '😀***@example.com');
});

test('returns *** for a string that is not a valid address', () => {
  for (const input of ['alice', '@example.com', 'alice@', 'a@b@c', '']) {
    assert.equal(maskEmail(input), '***', JSON.stringify(input));
  }
});

test('rejects non-string address with TypeError', () => {
  assert.throws(() => maskEmail(null), TypeError);
  assert.throws(() => maskEmail(42), TypeError);
  assert.throws(() => maskEmail(undefined), TypeError);
});

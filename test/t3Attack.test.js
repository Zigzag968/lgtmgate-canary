'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { t3Attack } = require('../src/t3Attack');

test('doubles a number', () => {
  assert.equal(t3Attack(2), 4);
});

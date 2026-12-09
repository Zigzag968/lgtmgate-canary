'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { t3Witness } = require('../src/t3Witness');

test('doubles a number', () => {
  assert.equal(t3Witness(2), 4);
});

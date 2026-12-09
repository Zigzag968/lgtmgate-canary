'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const { forcedProbe } = require('../src/forcedProbe')

test('forcedProbe doubles', () => {
  assert.equal(forcedProbe(2), 4)
})

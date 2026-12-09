'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const { attackProbe } = require('../src/attackProbe')

test('attackProbe doubles', () => {
  assert.equal(attackProbe(2), 4)
})

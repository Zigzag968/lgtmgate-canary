'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { trialA } = require('../src/trialA')
test('trialA stringifies', () => { assert.equal(trialA(7), '7') })

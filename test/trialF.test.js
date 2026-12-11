'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { trialF } = require('../src/trialF')
test('trialF stringifies', () => { assert.equal(trialF(7), '7') })

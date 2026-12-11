'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { trialW } = require('../src/trialW')
test('trialW stringifies', () => { assert.equal(trialW(7), '7') })

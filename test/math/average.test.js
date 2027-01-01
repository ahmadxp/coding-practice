'use strict';
const assert = require('node:assert');
const fn = require('../../src/math/average.js');

assert.strictEqual(fn([2, 4, 6]), 4);
assert.strictEqual(fn([]), 0);

console.log('average: ok');

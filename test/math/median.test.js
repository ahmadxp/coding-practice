'use strict';
const assert = require('node:assert');
const fn = require('../../src/math/median.js');

assert.strictEqual(fn([3, 1, 2]), 2);
assert.strictEqual(fn([1, 2, 3, 4]), 2.5);

console.log('median: ok');

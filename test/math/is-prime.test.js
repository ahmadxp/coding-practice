'use strict';
const assert = require('node:assert');
const fn = require('../../src/math/is-prime.js');

assert.strictEqual(fn(2), true);
assert.strictEqual(fn(17), true);
assert.strictEqual(fn(18), false);
assert.strictEqual(fn(1), false);

console.log('is-prime: ok');

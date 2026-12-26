'use strict';
const assert = require('node:assert');
const fn = require('../../src/math/gcd.js');

assert.strictEqual(fn(12, 18), 6);
assert.strictEqual(fn(7, 5), 1);
assert.strictEqual(fn(0, 5), 5);

console.log('gcd: ok');

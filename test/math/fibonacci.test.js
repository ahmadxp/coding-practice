'use strict';
const assert = require('node:assert');
const fn = require('../../src/math/fibonacci.js');

assert.strictEqual(fn(0), 0);
assert.strictEqual(fn(1), 1);
assert.strictEqual(fn(10), 55);

console.log('fibonacci: ok');

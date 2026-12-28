'use strict';
const assert = require('node:assert');
const fn = require('../../src/math/clamp.js');

assert.strictEqual(fn(15, 0, 10), 10);
assert.strictEqual(fn(-3, 0, 10), 0);
assert.strictEqual(fn(5, 0, 10), 5);

console.log('clamp: ok');

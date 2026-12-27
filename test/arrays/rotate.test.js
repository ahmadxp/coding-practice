'use strict';
const assert = require('node:assert');
const fn = require('../../src/arrays/rotate.js');

assert.deepStrictEqual(fn([1, 2, 3, 4], 1), [4, 1, 2, 3]);
assert.deepStrictEqual(fn([1, 2, 3], -1), [2, 3, 1]);
assert.deepStrictEqual(fn([1, 2, 3], 3), [1, 2, 3]);

console.log('rotate: ok');

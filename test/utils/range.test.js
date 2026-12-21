'use strict';
const assert = require('node:assert');
const fn = require('../../src/utils/range.js');

assert.deepStrictEqual(fn(0, 5), [0, 1, 2, 3, 4]);
assert.deepStrictEqual(fn(1, 10, 3), [1, 4, 7]);
assert.deepStrictEqual(fn(5, 0, -2), [5, 3, 1]);

console.log('range: ok');

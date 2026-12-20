'use strict';
const assert = require('node:assert');
const fn = require('../../src/arrays/chunk.js');

assert.deepStrictEqual(fn([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
assert.deepStrictEqual(fn([], 3), []);
assert.throws(() => fn([1], 0));

console.log('chunk: ok');

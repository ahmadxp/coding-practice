'use strict';
const assert = require('node:assert');
const fn = require('../../src/arrays/flatten.js');

assert.deepStrictEqual(fn([1, [2, [3, 4]], 5]), [1, 2, 3, 4, 5]);
assert.deepStrictEqual(fn([]), []);

console.log('flatten: ok');

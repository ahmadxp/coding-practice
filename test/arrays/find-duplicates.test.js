'use strict';
const assert = require('node:assert');
const fn = require('../../src/arrays/find-duplicates.js');

assert.deepStrictEqual(fn([1, 2, 2, 3, 3, 3]), [2, 3]);
assert.deepStrictEqual(fn([1, 2, 3]), []);

console.log('find-duplicates: ok');

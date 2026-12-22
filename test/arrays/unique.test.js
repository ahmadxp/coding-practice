'use strict';
const assert = require('node:assert');
const fn = require('../../src/arrays/unique.js');

assert.deepStrictEqual(fn([1, 2, 2, 3, 1]), [1, 2, 3]);
assert.deepStrictEqual(fn(['a', 'a', 'b']), ['a', 'b']);

console.log('unique: ok');

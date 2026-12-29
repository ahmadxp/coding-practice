'use strict';
const assert = require('node:assert');
const fn = require('../../src/arrays/zip.js');

assert.deepStrictEqual(fn(['a', 'b'], [1, 2, 3]), [['a', 1], ['b', 2]]);

console.log('zip: ok');

'use strict';
const assert = require('node:assert');
const fn = require('../../src/objects/map-values.js');

assert.deepStrictEqual(fn({ a: 1, b: 2 }, (n) => n * 10), { a: 10, b: 20 });

console.log('map-values: ok');

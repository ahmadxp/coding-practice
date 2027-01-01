'use strict';
const assert = require('node:assert');
const fn = require('../../src/objects/count-by.js');

assert.deepStrictEqual(
  fn(['a', 'b', 'a'], (x) => x),
  { a: 2, b: 1 }
);

console.log('count-by: ok');

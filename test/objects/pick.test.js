'use strict';
const assert = require('node:assert');
const fn = require('../../src/objects/pick.js');

assert.deepStrictEqual(fn({ a: 1, b: 2, c: 3 }, ['a', 'c']), { a: 1, c: 3 });
assert.deepStrictEqual(fn({ a: 1 }, ['x']), {});

console.log('pick: ok');

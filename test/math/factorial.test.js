'use strict';
const assert = require('node:assert');
const fn = require('../../src/math/factorial.js');

assert.strictEqual(fn(0), 1);
assert.strictEqual(fn(5), 120);
assert.throws(() => fn(-1));

console.log('factorial: ok');

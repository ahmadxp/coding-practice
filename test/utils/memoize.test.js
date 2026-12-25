'use strict';
const assert = require('node:assert');
const fn = require('../../src/utils/memoize.js');

let calls = 0;
const double = fn((n) => { calls++; return n * 2; });
assert.strictEqual(double(21), 42);
assert.strictEqual(double(21), 42);
assert.strictEqual(calls, 1);

console.log('memoize: ok');

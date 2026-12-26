'use strict';
const assert = require('node:assert');
const fn = require('../../src/strings/count-vowels.js');

assert.strictEqual(fn('learning'), 3);
assert.strictEqual(fn('xyz'), 0);

console.log('count-vowels: ok');

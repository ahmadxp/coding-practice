'use strict';
const assert = require('node:assert');
const fn = require('../../src/strings/is-palindrome.js');

assert.strictEqual(fn('kasur rusak'), true);
assert.strictEqual(fn('Racecar'), true);
assert.strictEqual(fn('halo'), false);

console.log('is-palindrome: ok');

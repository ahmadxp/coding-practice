'use strict';
const assert = require('node:assert');
const fn = require('../../src/strings/initials.js');

assert.strictEqual(fn('budi santoso'), 'BS');
assert.strictEqual(fn('farhan'), 'F');

console.log('initials: ok');

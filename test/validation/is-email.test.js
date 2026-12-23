'use strict';
const assert = require('node:assert');
const fn = require('../../src/validation/is-email.js');

assert.strictEqual(fn('farhan@example.com'), true);
assert.strictEqual(fn('not-an-email'), false);
assert.strictEqual(fn('a@b'), false);

console.log('is-email: ok');

'use strict';
const assert = require('node:assert');
const fn = require('../../src/strings/truncate.js');

assert.strictEqual(fn('hello world', 5).length, 5);
assert.strictEqual(fn('hello', 10), 'hello');

console.log('truncate: ok');

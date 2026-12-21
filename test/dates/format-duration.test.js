'use strict';
const assert = require('node:assert');
const fn = require('../../src/dates/format-duration.js');

assert.strictEqual(fn(3661), '1h 1m 1s');
assert.strictEqual(fn(125), '2m 5s');
assert.strictEqual(fn(40), '40s');

console.log('format-duration: ok');

'use strict';
const assert = require('node:assert');
const fn = require('../../src/dates/days-between.js');

assert.strictEqual(fn('2026-12-20', '2026-12-25'), 5);
assert.strictEqual(fn('2026-12-25', '2026-12-20'), 5);

console.log('days-between: ok');

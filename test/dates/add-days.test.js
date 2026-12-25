'use strict';
const assert = require('node:assert');
const fn = require('../../src/dates/add-days.js');

assert.strictEqual(fn('2026-12-20', 5), '2026-12-25');
assert.strictEqual(fn('2026-01-31', 1), '2026-02-01');

console.log('add-days: ok');

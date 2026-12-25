'use strict';
const assert = require('node:assert');
const fn = require('../../src/arrays/group-by.js');

const grouped = fn(
  [{ city: 'Kama' }, { city: 'Fukuoka' }, { city: 'Kama' }],
  (item) => item.city
);
assert.strictEqual(grouped.Kama.length, 2);
assert.strictEqual(grouped.Fukuoka.length, 1);

console.log('group-by: ok');

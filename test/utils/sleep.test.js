'use strict';
const assert = require('node:assert');
const fn = require('../../src/utils/sleep.js');

(async () => {
  const start = Date.now();
  await fn(20);
  assert.ok(Date.now() - start >= 15);
})();

console.log('sleep: ok');

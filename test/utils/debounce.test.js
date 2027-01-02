'use strict';
const assert = require('node:assert');
const fn = require('../../src/utils/debounce.js');

(async () => {
  let calls = 0;
  const run = fn(() => { calls++; }, 10);
  run(); run(); run();
  await new Promise((resolve) => setTimeout(resolve, 40));
  assert.strictEqual(calls, 1);
})();

console.log('debounce: ok');

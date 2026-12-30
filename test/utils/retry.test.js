'use strict';
const assert = require('node:assert');
const fn = require('../../src/utils/retry.js');

(async () => {
  let tries = 0;
  const result = await fn(async () => {
    tries++;
    if (tries < 3) throw new Error('try again');
    return 'ok';
  }, 3);
  assert.strictEqual(result, 'ok');
  assert.strictEqual(tries, 3);
})();

console.log('retry: ok');

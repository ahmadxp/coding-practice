'use strict';
const assert = require('node:assert');
const fn = require('../../src/validation/parse-query.js');

assert.deepStrictEqual(fn('?a=1&b=hello%20world'), { a: '1', b: 'hello world' });
assert.deepStrictEqual(fn(''), {});

console.log('parse-query: ok');

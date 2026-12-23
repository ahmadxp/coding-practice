'use strict';
const assert = require('node:assert');
const fn = require('../../src/objects/omit.js');

assert.deepStrictEqual(fn({ a: 1, b: 2, c: 3 }, ['b']), { a: 1, c: 3 });
assert.deepStrictEqual(fn({ a: 1 }, []), { a: 1 });

console.log('omit: ok');

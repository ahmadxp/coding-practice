'use strict';
const assert = require('node:assert');
const fn = require('../../src/objects/invert-object.js');

assert.deepStrictEqual(fn({ a: '1', b: '2' }), { 1: 'a', 2: 'b' });

console.log('invert-object: ok');

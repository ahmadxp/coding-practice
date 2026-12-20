'use strict';
const assert = require('node:assert');
const fn = require('../../src/strings/reverse-words.js');

assert.strictEqual(fn('learning to code today'), 'today code to learning');
assert.strictEqual(fn('satu'), 'satu');

console.log('reverse-words: ok');

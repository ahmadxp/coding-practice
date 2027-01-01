'use strict';
const assert = require('node:assert');
const fn = require('../../src/strings/title-case.js');

assert.strictEqual(fn('learning CODE today'), 'Learning Code Today');

console.log('title-case: ok');

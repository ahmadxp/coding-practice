'use strict';
const assert = require('node:assert');
const fn = require('../../src/strings/slugify.js');

assert.strictEqual(fn('Learning to Code! 2026'), 'learning-to-code-2026');
assert.strictEqual(fn('  Hello   World  '), 'hello-world');

console.log('slugify: ok');

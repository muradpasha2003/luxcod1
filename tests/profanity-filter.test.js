// Run with: node --test tests/
// Uses Node's built-in test runner so the project keeps zero dependencies.
const test = require('node:test');
const assert = require('node:assert');
const { hasProfanity } = require('../profanity-filter.js');

test('does not flag an Arabic word that merely starts with a blocked word', () => {
  // "كلبش" (to handcuff) is not "كلب" (dog). The old matcher flagged it.
  assert.strictEqual(hasProfanity('اتكلبش الراجل في القسم'), false);
  assert.strictEqual(hasProfanity('كلبشة'), false);
});

test('does not flag an English word that merely contains a blocked word', () => {
  // "class" contains "ass"; "hello" contains "hell"; "assistant" contains "ass".
  assert.strictEqual(hasProfanity('the whole class was quiet'), false);
  assert.strictEqual(hasProfanity('hello there'), false);
  assert.strictEqual(hasProfanity('assistant manager'), false);
});

test('still flags the blocked words when they stand alone', () => {
  assert.strictEqual(hasProfanity('يا كلب'), true);
  assert.strictEqual(hasProfanity('كلب'), true);
  assert.strictEqual(hasProfanity('you ass'), true);
  assert.strictEqual(hasProfanity('hell'), true);
});

test('still flags a blocked word followed by punctuation or at the end of a sentence', () => {
  assert.strictEqual(hasProfanity('كلب!'), true);
  assert.strictEqual(hasProfanity('(كلب)'), true);
  assert.strictEqual(hasProfanity('ass.'), true);
  assert.strictEqual(hasProfanity('what the hell?'), true);
});

test('still flags a blocked word carrying the Arabic definite article or a preposition', () => {
  // These matched before the fix and must keep matching.
  assert.strictEqual(hasProfanity('الكلب بينبح'), true);
  assert.strictEqual(hasProfanity('بالكلب'), true);
});

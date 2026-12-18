import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capitalize, wordCount } from '../src/strings.js';

test('capitalize upper-cases the first letter', () => {
  assert.equal(capitalize('hello'), 'Hello');
  assert.equal(capitalize('hello world'), 'Hello world');
});

test('capitalize leaves the rest of the string unchanged', () => {
  assert.equal(capitalize('hELLO'), 'HELLO');
  assert.equal(capitalize('Already'), 'Already');
});

test('capitalize handles the empty string', () => {
  assert.equal(capitalize(''), '');
});

test('capitalize does not trim leading whitespace', () => {
  assert.equal(capitalize('  hi'), '  hi');
});

test('wordCount counts words in normal input', () => {
  assert.equal(wordCount('one'), 1);
  assert.equal(wordCount('the quick brown fox'), 4);
});

test('wordCount returns 0 for the empty string', () => {
  assert.equal(wordCount(''), 0);
});

test('wordCount ignores extra and mixed whitespace', () => {
  assert.equal(wordCount('   '), 0);
  assert.equal(wordCount('  a   b  '), 2);
  assert.equal(wordCount('a\tb\nc'), 3);
});

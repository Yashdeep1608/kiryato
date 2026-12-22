import test from 'node:test';
import assert from 'node:assert/strict';
import { demoFromLocation, demoPath } from './demoRoutes.js';

test('clean demo paths and old query links resolve to the same demo', () => {
  assert.equal(demoFromLocation(new URL('https://kriyato.in/demos/medical')), 'medical');
  assert.equal(demoFromLocation(new URL('https://kriyato.in/?demo=medical&utm_source=instagram')), 'medical');
  assert.equal(demoFromLocation(new URL('https://kriyato.in/demos/ai#ai-gen')), 'ai');
  assert.equal(demoFromLocation(new URL('https://kriyato.in/demos/unknown')), 'home');
  assert.equal(demoPath('education'), '/demos/education');
});

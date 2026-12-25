'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  calculateMarks,
  formatMarks,
  LIMITS,
} = require('../js/scoring.js');

test('80, 50, 20 -> 225 marks, passes', () => {
  const result = calculateMarks({ tamil: 80, gs: 50, aptitude: 20 });

  assert.equal(result.valid, true);
  assert.equal(result.status, 'passed');
  assert.equal(result.evaluated, true);
  assert.equal(result.tamilMeetsMinimum, true);
  assert.equal(result.reachesTotalMinimum, true);
  assert.equal(result.tamil.marks, 120);
  assert.equal(result.gs.marks, 75);
  assert.equal(result.aptitude.marks, 30);
  assert.equal(result.totalMarks, 225);
});

test('39, 75, 25 -> Tamil 58.5, not evaluated', () => {
  const result = calculateMarks({ tamil: 39, gs: 75, aptitude: 25 });

  assert.equal(result.valid, true);
  assert.equal(result.status, 'tamil_failed');
  assert.equal(result.evaluated, false);
  assert.equal(result.tamilMeetsMinimum, false);
  assert.equal(result.reachesTotalMinimum, false);
  assert.equal(result.tamil.marks, 58.5);
  assert.equal(result.gs.evaluated, false);
  assert.equal(result.gs.marks, null);
  assert.equal(result.aptitude.evaluated, false);
  assert.equal(result.aptitude.marks, null);
  assert.equal(result.totalMarks, null);
});

test('40, 0, 0 -> 60 marks, Tamil passes, total below 90', () => {
  const result = calculateMarks({ tamil: 40, gs: 0, aptitude: 0 });

  assert.equal(result.valid, true);
  assert.equal(result.status, 'below_total_minimum');
  assert.equal(result.evaluated, true);
  assert.equal(result.tamilMeetsMinimum, true);
  assert.equal(result.reachesTotalMinimum, false);
  assert.equal(result.tamil.marks, 60);
  assert.equal(result.gs.marks, 0);
  assert.equal(result.aptitude.marks, 0);
  assert.equal(result.totalMarks, 60);
});

test('100, 75, 25 -> 300 marks', () => {
  const result = calculateMarks({ tamil: 100, gs: 75, aptitude: 25 });

  assert.equal(result.valid, true);
  assert.equal(result.status, 'passed');
  assert.equal(result.evaluated, true);
  assert.equal(result.tamilMeetsMinimum, true);
  assert.equal(result.reachesTotalMinimum, true);
  assert.equal(result.tamil.marks, 150);
  assert.equal(result.gs.marks, 112.5);
  assert.equal(result.aptitude.marks, 37.5);
  assert.equal(result.totalMarks, 300);
});

test('exact 90 mark threshold passes', () => {
  const pass = calculateMarks({ tamil: 40, gs: 20, aptitude: 0 });
  assert.equal(pass.totalMarks, 90);
  assert.equal(pass.status, 'passed');
  assert.equal(pass.reachesTotalMinimum, true);

  const fail = calculateMarks({ tamil: 40, gs: 19, aptitude: 0 });
  assert.equal(fail.totalMarks, 88.5);
  assert.equal(fail.status, 'below_total_minimum');
  assert.equal(fail.reachesTotalMinimum, false);
});

test('accepts numeric strings with surrounding whitespace', () => {
  const result = calculateMarks({ tamil: ' 80 ', gs: '50', aptitude: '020' });
  assert.equal(result.valid, true);
  assert.equal(result.totalMarks, 225);
});

test('rejects empty, decimal, negative, out-of-range, and non-numeric inputs', () => {
  const empty = calculateMarks({ tamil: '', gs: '', aptitude: '' });
  assert.equal(empty.valid, false);
  assert.equal(empty.errors.tamil.code, 'required');
  assert.equal(empty.errors.gs.code, 'required');
  assert.equal(empty.errors.aptitude.code, 'required');

  const invalid = calculateMarks({ tamil: 50.5, gs: -1, aptitude: 'abc' });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errors.tamil.code, 'whole_number');
  assert.equal(invalid.errors.gs.code, 'whole_number');
  assert.equal(invalid.errors.aptitude.code, 'whole_number');

  const outOfRange = calculateMarks({ tamil: 101, gs: 76, aptitude: 26 });
  assert.equal(outOfRange.valid, false);
  assert.equal(outOfRange.errors.tamil.code, 'range');
  assert.equal(outOfRange.errors.gs.code, 'range');
  assert.equal(outOfRange.errors.aptitude.code, 'range');

  const sci = calculateMarks({ tamil: '1e2', gs: '+10', aptitude: '10.0' });
  assert.equal(sci.valid, false);
  assert.equal(sci.errors.tamil.code, 'whole_number');
  assert.equal(sci.errors.gs.code, 'whole_number');
  assert.equal(sci.errors.aptitude.code, 'whole_number');
});

test('formatMarks strips trailing .0 and keeps .5', () => {
  assert.equal(formatMarks(150), '150');
  assert.equal(formatMarks(58.5), '58.5');
  assert.equal(formatMarks(0), '0');
  assert.equal(formatMarks(null), '—');
  assert.equal(LIMITS.totalMaxMarks, 300);
});

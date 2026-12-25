/**
 * TNPSC Group 4 Marks Calculator — Pure Scoring & Validation Logic
 *
 * Designed to run with zero dependencies in both:
 *  - Browsers (attached to window.Group4Scoring)
 *  - Node.js (CommonJS module.exports)
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Group4Scoring = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var MARKS_PER_QUESTION = 1.5;
  var MARKS_PER_QUESTION_TENTHS = 15; // Exact integer arithmetic (x * 15 / 10)

  var LIMITS = Object.freeze({
    tamil: Object.freeze({ min: 0, max: 100, maxMarks: 150 }),
    gs: Object.freeze({ min: 0, max: 75, maxMarks: 112.5 }),
    aptitude: Object.freeze({ min: 0, max: 25, maxMarks: 37.5 }),
    totalMaxQuestions: 200,
    totalMaxMarks: 300,
    tamilMinMarks: 60,
    tamilMinQuestions: 40,
    totalMinMarks: 90,
  });

  var WHOLE_NUMBER_RE = /^\d+$/;

  /**
   * Multiplies an integer question count by 1.5 without floating-point drift.
   * Example: 39 -> 58.5, 100 -> 150, 75 -> 112.5
   */
  function questionsToMarks(count) {
    return (count * MARKS_PER_QUESTION_TENTHS) / 10;
  }

  /**
   * Formats a mark value cleanly (e.g. 150 -> "150", 58.5 -> "58.5").
   */
  function formatMarks(value) {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      return '—';
    }
    return Number.isInteger(value) ? String(value) : value.toFixed(1);
  }

  /**
   * Validates a single raw input (string or number) as a whole number within [min, max].
   * Returns { valid: true, value: number } or { valid: false, code: string, min, max }.
   */
  function validateField(raw, fieldKey) {
    var limit = LIMITS[fieldKey];
    if (!limit) {
      return { valid: false, code: 'unknown_field' };
    }

    if (raw === null || raw === undefined) {
      return { valid: false, code: 'required', min: limit.min, max: limit.max };
    }

    var str = typeof raw === 'number' ? String(raw) : String(raw).trim();

    if (str === '') {
      return { valid: false, code: 'required', min: limit.min, max: limit.max };
    }

    // Reject decimals, negative signs, "+", spaces, scientific notation ("1e2"), non-digits.
    if (!WHOLE_NUMBER_RE.test(str)) {
      return { valid: false, code: 'whole_number', min: limit.min, max: limit.max };
    }

    var num = Number(str);
    if (!Number.isSafeInteger(num)) {
      return { valid: false, code: 'whole_number', min: limit.min, max: limit.max };
    }

    if (num < limit.min || num > limit.max) {
      return { valid: false, code: 'range', min: limit.min, max: limit.max };
    }

    return { valid: true, value: num };
  }

  /**
   * Calculates TNPSC Group 4 marks from raw or numeric correct answer counts.
   *
   * @param {{ tamil: number|string, gs: number|string, aptitude: number|string }} input
   * @returns {object} Validation errors or detailed evaluation result.
   */
  function calculateMarks(input) {
    var safeInput = input && typeof input === 'object' ? input : {};
    var fields = ['tamil', 'gs', 'aptitude'];
    var errors = {};
    var parsed = {};
    var hasErrors = false;

    for (var i = 0; i < fields.length; i += 1) {
      var key = fields[i];
      var check = validateField(safeInput[key], key);
      if (!check.valid) {
        errors[key] = check;
        hasErrors = true;
      } else {
        parsed[key] = check.value;
      }
    }

    if (hasErrors) {
      return {
        valid: false,
        errors: errors,
      };
    }

    var tamilMarks = questionsToMarks(parsed.tamil);
    var tamilMeetsMinimum = tamilMarks >= LIMITS.tamilMinMarks;

    if (!tamilMeetsMinimum) {
      return {
        valid: true,
        status: 'tamil_failed',
        tamil: {
          correct: parsed.tamil,
          maxQuestions: LIMITS.tamil.max,
          marks: tamilMarks,
          maxMarks: LIMITS.tamil.maxMarks,
          meetsMinimum: false,
        },
        gs: {
          correct: parsed.gs,
          maxQuestions: LIMITS.gs.max,
          marks: null,
          maxMarks: LIMITS.gs.maxMarks,
          evaluated: false,
        },
        aptitude: {
          correct: parsed.aptitude,
          maxQuestions: LIMITS.aptitude.max,
          marks: null,
          maxMarks: LIMITS.aptitude.maxMarks,
          evaluated: false,
        },
        evaluated: false,
        tamilMeetsMinimum: false,
        reachesTotalMinimum: false,
        totalMarks: null,
        totalMaxMarks: LIMITS.totalMaxMarks,
      };
    }

    var gsMarks = questionsToMarks(parsed.gs);
    var aptitudeMarks = questionsToMarks(parsed.aptitude);
    var totalTenths =
      (parsed.tamil + parsed.gs + parsed.aptitude) * MARKS_PER_QUESTION_TENTHS;
    var totalMarks = totalTenths / 10;
    var reachesTotalMinimum = totalMarks >= LIMITS.totalMinMarks;

    return {
      valid: true,
      status: reachesTotalMinimum ? 'passed' : 'below_total_minimum',
      tamil: {
        correct: parsed.tamil,
        maxQuestions: LIMITS.tamil.max,
        marks: tamilMarks,
        maxMarks: LIMITS.tamil.maxMarks,
        meetsMinimum: true,
      },
      gs: {
        correct: parsed.gs,
        maxQuestions: LIMITS.gs.max,
        marks: gsMarks,
        maxMarks: LIMITS.gs.maxMarks,
        evaluated: true,
      },
      aptitude: {
        correct: parsed.aptitude,
        maxQuestions: LIMITS.aptitude.max,
        marks: aptitudeMarks,
        maxMarks: LIMITS.aptitude.maxMarks,
        evaluated: true,
      },
      evaluated: true,
      tamilMeetsMinimum: true,
      reachesTotalMinimum: reachesTotalMinimum,
      totalMarks: totalMarks,
      totalMaxMarks: LIMITS.totalMaxMarks,
    };
  }

  return {
    MARKS_PER_QUESTION: MARKS_PER_QUESTION,
    LIMITS: LIMITS,
    questionsToMarks: questionsToMarks,
    formatMarks: formatMarks,
    validateField: validateField,
    calculateMarks: calculateMarks,
  };
});

/**
 * UI Controller for TNPSC Group 4 Marks Calculator (All Pages)
 */
(function () {
  'use strict';

  var i18n = window.Group4I18n;
  var scoring = window.Group4Scoring;
  var THEME_STORAGE_KEY = 'tnpsc_g4_theme';
  var currentLang = i18n.getSavedLang();
  var currentTheme = getSavedTheme();
  var lastResult = null;
  var lastErrors = null;

  function getSavedTheme() {
    try {
      var saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (e) {
      // Ignore storage errors
    }
    return 'dark';
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
      // Ignore storage errors
    }
  }

  function updateThemeButtons() {
    var isLight = currentTheme === 'light';
    var labelKey = isLight ? 'theme.toDark' : 'theme.toLight';
    var label = i18n.t(currentLang, labelKey);
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].setAttribute('aria-label', label);
      buttons[i].setAttribute('title', label);
      buttons[i].setAttribute('aria-pressed', isLight ? 'true' : 'false');
    }

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isLight ? '#FFFFFF' : '#1F1F1F');
    }
  }

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    saveTheme(currentTheme);
    updateThemeButtons();
  }

  function bindThemeToggle() {
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener('click', function () {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
      });
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatError(errObj) {
    if (!errObj) {
      return '';
    }
    var key = 'err.' + errObj.code;
    return i18n.t(currentLang, key, { min: errObj.min, max: errObj.max });
  }

  function setFieldError(fieldId, errorElId, errObj) {
    var input = document.getElementById(fieldId);
    var errorEl = document.getElementById(errorElId);
    if (!input || !errorEl) {
      return;
    }

    if (errObj) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = formatError(errObj);
      errorEl.classList.add('is-visible');
    } else {
      input.setAttribute('aria-invalid', 'false');
      errorEl.textContent = '';
      errorEl.classList.remove('is-visible');
    }
  }

  function renderEmptyResult() {
    var container = document.getElementById('result-content');
    if (!container) {
      return;
    }

    container.innerHTML =
      '<div class="result-empty">' +
      '<p class="result-empty__title">' + escapeHtml(i18n.t(currentLang, 'result.empty.title')) + '</p>' +
      '<p style="margin:0;font-size:0.90625rem;">' + escapeHtml(i18n.t(currentLang, 'result.empty.body')) + '</p>' +
      '<ul class="result-empty__list">' +
      '<li>' + escapeHtml(i18n.t(currentLang, 'result.empty.li1')) + '</li>' +
      '<li>' + escapeHtml(i18n.t(currentLang, 'result.empty.li2')) + '</li>' +
      '<li>' + escapeHtml(i18n.t(currentLang, 'result.empty.li3')) + '</li>' +
      '</ul>' +
      '</div>';
  }

  function renderResult(result) {
    var container = document.getElementById('result-content');
    if (!container) {
      return;
    }

    var fmt = scoring.formatMarks;
    var t = function (key, vars) {
      return i18n.t(currentLang, key, vars);
    };

    var bannerClass = 'status-banner--failed';
    var bannerLabel = t('status.tamilFailed.label');
    var bannerMsg = t('status.tamilFailed.msg');

    if (result.status === 'passed') {
      bannerClass = 'status-banner--passed';
      bannerLabel = t('status.passed.label');
      bannerMsg = t('status.passed.msg');
    } else if (result.status === 'below_total_minimum') {
      bannerClass = 'status-banner--warning';
      bannerLabel = t('status.belowTotal.label');
      bannerMsg = t('status.belowTotal.msg');
    }

    var totalBoxHtml;
    if (result.evaluated) {
      var pct = ((result.totalMarks / result.totalMaxMarks) * 100).toFixed(1);
      var pctDisplay = pct.endsWith('.0') ? pct.slice(0, -2) : pct;
      totalBoxHtml =
        '<div class="total-box">' +
        '<span class="total-box__label">' + escapeHtml(t('total.label')) + '</span>' +
        '<span class="total-box__score tabular">' + escapeHtml(fmt(result.totalMarks)) +
        ' <span class="total-box__max">/ 300</span></span>' +
        '<span class="total-box__pct tabular">' + escapeHtml(t('total.pct', { pct: pctDisplay })) + '</span>' +
        '</div>';
    } else {
      totalBoxHtml =
        '<div class="total-box">' +
        '<span class="total-box__label">' + escapeHtml(t('total.label')) + '</span>' +
        '<span class="total-box__score" style="font-size:1.375rem;color:var(--err-text);">' +
        escapeHtml(t('total.notEvaluated')) + '</span>' +
        '<span class="total-box__pct">' + escapeHtml(t('total.tamilOnlyHint')) + '</span>' +
        '</div>';
    }

    var tamilBadge = result.tamilMeetsMinimum
      ? '<span class="score-badge score-badge--ok">' + escapeHtml(t('badge.pass')) + '</span>'
      : '<span class="score-badge score-badge--fail">' + escapeHtml(t('badge.fail')) + '</span>';

    var gsMarksText = result.gs.evaluated ? fmt(result.gs.marks) + ' / 112.5' : '—';
    var aptMarksText = result.aptitude.evaluated ? fmt(result.aptitude.marks) + ' / 37.5' : '—';

    var gsBadge = result.gs.evaluated
      ? '<span class="score-badge score-badge--na">' + escapeHtml(t('badge.evaluated')) + '</span>'
      : '<span class="score-badge score-badge--na">' + escapeHtml(t('badge.notEvaluated')) + '</span>';

    var aptBadge = result.aptitude.evaluated
      ? '<span class="score-badge score-badge--na">' + escapeHtml(t('badge.evaluated')) + '</span>'
      : '<span class="score-badge score-badge--na">' + escapeHtml(t('badge.notEvaluated')) + '</span>';

    var tamilWidth = Math.min(100, (result.tamil.marks / 150) * 100).toFixed(1);
    var tamilBarClass = result.tamilMeetsMinimum ? 'bar-fill--ok' : 'bar-fill--err';

    var barsHtml =
      '<div class="bar-group">' +
      '<div>' +
      '<div class="bar-row__meta">' +
      '<span>' + escapeHtml(t('bar.tamil')) + '</span>' +
      '<strong class="tabular">' + escapeHtml(fmt(result.tamil.marks)) + ' / 150</strong>' +
      '</div>' +
      '<div class="bar-track" aria-hidden="true">' +
      '<div class="bar-fill ' + tamilBarClass + '" style="width:' + tamilWidth + '%"></div>' +
      '<div class="bar-threshold" style="left:40%" title="60 / 150"></div>' +
      '</div>' +
      '</div>';

    if (result.evaluated) {
      var totalWidth = Math.min(100, (result.totalMarks / 300) * 100).toFixed(1);
      var totalBarClass = result.reachesTotalMinimum ? 'bar-fill--ok' : 'bar-fill--warn';
      barsHtml +=
        '<div>' +
        '<div class="bar-row__meta">' +
        '<span>' + escapeHtml(t('bar.total')) + '</span>' +
        '<strong class="tabular">' + escapeHtml(fmt(result.totalMarks)) + ' / 300</strong>' +
        '</div>' +
        '<div class="bar-track" aria-hidden="true">' +
        '<div class="bar-fill ' + totalBarClass + '" style="width:' + totalWidth + '%"></div>' +
        '<div class="bar-threshold" style="left:30%" title="90 / 300"></div>' +
        '</div>' +
        '</div>';
    }

    barsHtml += '</div>';

    container.innerHTML =
      '<div class="status-banner ' + bannerClass + '" role="status">' +
      '<span class="status-banner__label">' + escapeHtml(bannerLabel) + '</span>' +
      '<p class="status-banner__message">' + escapeHtml(bannerMsg) + '</p>' +
      '</div>' +
      totalBoxHtml +
      '<div class="score-table-wrap">' +
      '<table class="score-table">' +
      '<thead><tr>' +
      '<th>' + escapeHtml(t('table.section')) + '</th>' +
      '<th class="col-num">' + escapeHtml(t('table.correct')) + '</th>' +
      '<th class="col-num">' + escapeHtml(t('table.marks')) + '</th>' +
      '<th class="col-num">' + escapeHtml(t('table.status')) + '</th>' +
      '</tr></thead>' +
      '<tbody>' +
      '<tr>' +
      '<td><span class="score-table__section-name">' + escapeHtml(t('table.tamil.name')) + '</span>' +
      '<span class="score-table__section-note">' + escapeHtml(t('table.tamil.note')) + '</span></td>' +
      '<td class="col-num tabular">' + escapeHtml(result.tamil.correct) + ' / 100</td>' +
      '<td class="col-num tabular"><strong>' + escapeHtml(fmt(result.tamil.marks)) + '</strong> / 150</td>' +
      '<td class="col-num">' + tamilBadge + '</td>' +
      '</tr>' +
      '<tr>' +
      '<td><span class="score-table__section-name">' + escapeHtml(t('table.gs.name')) + '</span>' +
      '<span class="score-table__section-note">' + escapeHtml(t('table.gs.note')) + '</span></td>' +
      '<td class="col-num tabular">' + escapeHtml(result.gs.correct) + ' / 75</td>' +
      '<td class="col-num tabular">' + escapeHtml(gsMarksText) + '</td>' +
      '<td class="col-num">' + gsBadge + '</td>' +
      '</tr>' +
      '<tr>' +
      '<td><span class="score-table__section-name">' + escapeHtml(t('table.apt.name')) + '</span>' +
      '<span class="score-table__section-note">' + escapeHtml(t('table.apt.note')) + '</span></td>' +
      '<td class="col-num tabular">' + escapeHtml(result.aptitude.correct) + ' / 25</td>' +
      '<td class="col-num tabular">' + escapeHtml(aptMarksText) + '</td>' +
      '<td class="col-num">' + aptBadge + '</td>' +
      '</tr>' +
      '</tbody>' +
      '</table>' +
      '</div>' +
      barsHtml +
      '<div class="cutoff-note"><strong>' + escapeHtml(t('cutoff.strong')) + '</strong> ' +
      escapeHtml(t('cutoff.text')) + '</div>' +
      '<div class="result-actions">' +
      '<button type="button" class="btn btn--ghost" id="btn-print">' +
      escapeHtml(t('btn.print')) + '</button>' +
      '</div>';

    var printBtn = document.getElementById('btn-print');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }
  }

  function applyLanguage(lang) {
    currentLang = i18n.applyTranslations(lang);
    updateThemeButtons();

    // Re-render dynamic validation messages & scorecard if present
    if (lastErrors) {
      setFieldError('input-tamil', 'error-tamil', lastErrors.tamil);
      setFieldError('input-gs', 'error-gs', lastErrors.gs);
      setFieldError('input-aptitude', 'error-aptitude', lastErrors.aptitude);
    }

    if (lastResult) {
      renderResult(lastResult);
    } else if (document.getElementById('result-content')) {
      renderEmptyResult();
    }
  }

  function bindLanguageToggle() {
    var buttons = document.querySelectorAll('[data-lang-btn]');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener('click', function () {
        var nextLang = this.getAttribute('data-lang-btn');
        if (nextLang !== currentLang) {
          applyLanguage(nextLang);
        }
      });
    }
  }

  function bindCalculator() {
    var form = document.getElementById('calc-form');
    if (!form) {
      return;
    }

    var tamilInput = document.getElementById('input-tamil');
    var gsInput = document.getElementById('input-gs');
    var aptInput = document.getElementById('input-aptitude');
    var resetBtn = document.getElementById('btn-reset');
    var resultPanel = document.getElementById('result-panel');

    var fieldMap = [
      { key: 'tamil', inputId: 'input-tamil', errorId: 'error-tamil' },
      { key: 'gs', inputId: 'input-gs', errorId: 'error-gs' },
      { key: 'aptitude', inputId: 'input-aptitude', errorId: 'error-aptitude' },
    ];

    // Clear a field's error message as soon as the user corrects it
    fieldMap.forEach(function (item) {
      var el = document.getElementById(item.inputId);
      if (el) {
        el.addEventListener('input', function () {
          if (lastErrors && lastErrors[item.key]) {
            var check = scoring.validateField(el.value, item.key);
            if (check.valid) {
              delete lastErrors[item.key];
              setFieldError(item.inputId, item.errorId, null);
            }
          }
        });
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var res = scoring.calculateMarks({
        tamil: tamilInput.value,
        gs: gsInput.value,
        aptitude: aptInput.value,
      });

      if (!res.valid) {
        lastErrors = res.errors;
        setFieldError('input-tamil', 'error-tamil', res.errors.tamil || null);
        setFieldError('input-gs', 'error-gs', res.errors.gs || null);
        setFieldError('input-aptitude', 'error-aptitude', res.errors.aptitude || null);

        // Move focus to the first invalid field for quick correction
        for (var i = 0; i < fieldMap.length; i += 1) {
          if (res.errors[fieldMap[i].key]) {
            document.getElementById(fieldMap[i].inputId).focus();
            break;
          }
        }
        return;
      }

      lastErrors = null;
      setFieldError('input-tamil', 'error-tamil', null);
      setFieldError('input-gs', 'error-gs', null);
      setFieldError('input-aptitude', 'error-aptitude', null);

      lastResult = res;
      renderResult(res);

      // On narrow mobile screens, gently scroll the result into view
      if (window.innerWidth < 860 && resultPanel) {
        resultPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        lastErrors = null;
        lastResult = null;
        setFieldError('input-tamil', 'error-tamil', null);
        setFieldError('input-gs', 'error-gs', null);
        setFieldError('input-aptitude', 'error-aptitude', null);
        renderEmptyResult();
        tamilInput.focus();
      });
    }
  }

  function setYear() {
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function init() {
    setYear();
    bindThemeToggle();
    bindLanguageToggle();
    bindCalculator();
    applyTheme(currentTheme);
    applyLanguage(currentLang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

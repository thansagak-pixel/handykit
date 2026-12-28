(function () {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const numberFormat = new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 10
  });
  const percentFormat = new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 4
  });

  function formatNumber(value) {
    if (!Number.isFinite(value)) return '—';
    if (Object.is(value, -0)) value = 0;
    return numberFormat.format(value);
  }

  function formatPercent(value) {
    if (!Number.isFinite(value)) return '—';
    if (Object.is(value, -0)) value = 0;
    return percentFormat.format(value) + '%';
  }

  function applyTheme(theme, persist) {
    const nextTheme = theme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = nextTheme;

    if (themeToggle) {
      const label = nextTheme === 'dark'
        ? 'Switch to light theme'
        : 'Switch to dark theme';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
      themeToggle.setAttribute('aria-pressed', String(nextTheme === 'dark'));
    }

    if (themeColor) {
      themeColor.setAttribute('content', nextTheme === 'dark' ? '#0B1114' : '#F5F7FA');
    }

    if (persist) {
      try {
        localStorage.setItem('handykit-theme', nextTheme);
      } catch (error) {
        // Storage can be unavailable; the page still works with the current theme.
      }
    }
  }

  function setStatus(element, message, type) {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle('is-success', type === 'success');
    element.classList.toggle('is-error', type === 'error');
  }

  async function copyText(text, options) {
    const opts = options || {};
    if (!text || !text.trim()) {
      return { ok: false, message: opts.emptyMessage || 'There is nothing to copy.' };
    }

    const successMessage = opts.successMessage || 'Copied to clipboard.';
    const fallbackMessage = opts.fallbackMessage || 'Copy failed. Select the text and copy it manually.';

    try {
      if (navigator.clipboard && window.isSecureContext) {
        let timeoutId;
        const timeout = new Promise(function (_, reject) {
          timeoutId = window.setTimeout(function () {
            reject(new Error('Clipboard timed out.'));
          }, 2000);
        });

        try {
          await Promise.race([navigator.clipboard.writeText(text), timeout]);
          return { ok: true, message: successMessage };
        } catch (error) {
          window.clearTimeout(timeoutId);
        }
      }
    } catch (error) {
      // Fall through to the selection-based fallback.
    }

    try {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.top = '-1000px';
      helper.style.left = '-1000px';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.focus();
      helper.select();
      helper.setSelectionRange(0, helper.value.length);
      const copied = document.execCommand('copy');
      document.body.removeChild(helper);
      if (copied) return { ok: true, message: successMessage };
    } catch (error) {
      // Fall through to the failure message.
    }

    if (typeof opts.onFailure === 'function') {
      try {
        opts.onFailure();
      } catch (error) {
        // The failure message is still useful if selection fails.
      }
    }

    return { ok: false, message: fallbackMessage };
  }

  function debounce(callback, wait) {
    let timer;
    return function debounced() {
      const args = arguments;
      const context = this;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        callback.apply(context, args);
      }, wait);
    };
  }

  function initThemeToggle() {
    if (!themeToggle) return;
    const sync = function () {
      const theme = root.dataset.theme === 'dark' ? 'dark' : 'light';
      const label = theme === 'dark'
        ? 'Switch to light theme'
        : 'Switch to dark theme';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
      themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    };

    sync();

    themeToggle.addEventListener('click', function () {
      const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme, true);
    });
  }

  function initSearch() {
    const input = document.getElementById('tool-search');
    if (!input) return;

    const grid = document.getElementById('tool-grid');
    const status = document.getElementById('search-status');
    const noResults = document.getElementById('no-results');
    const cards = grid ? Array.from(grid.querySelectorAll('.tool-card')) : [];

    function applyFilter() {
      const query = input.value.trim().toLowerCase();
      let visible = 0;

      cards.forEach(function (card) {
        const match = !query || card.textContent.toLowerCase().indexOf(query) !== -1;
        card.hidden = !match;
        if (match) visible += 1;
      });

      if (noResults) noResults.hidden = visible !== 0;

      if (status) {
        if (!query) {
          status.textContent = 'Showing all ' + cards.length + ' tools.';
        } else if (visible === 0) {
          status.textContent = 'No tools match “' + input.value.trim() + '”.';
        } else {
          status.textContent = 'Showing ' + visible + (visible === 1 ? ' tool' : ' tools') +
            ' for “' + input.value.trim() + '”.';
        }
      }
    }

    input.addEventListener('input', applyFilter);
    applyFilter();
  }

  function initFooterYear() {
    const yearElements = document.querySelectorAll('[data-year]');
    const year = String(new Date().getFullYear());
    yearElements.forEach(function (element) {
      element.textContent = year;
    });
  }

  initThemeToggle();
  initSearch();
  initFooterYear();

  window.HandyKit = {
    copyText: copyText,
    setStatus: setStatus,
    formatNumber: formatNumber,
    formatPercent: formatPercent,
    debounce: debounce
  };
})();

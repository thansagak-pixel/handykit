(function () {
  'use strict';

  const modeInputs = Array.from(document.querySelectorAll('input[name="calc-mode"]'));
  const panels = Array.from(document.querySelectorAll('[data-calc-panel]'));
  const panelsByMode = new Map(panels.map(function (panel) {
    return [panel.dataset.calcPanel, panel];
  }));
  const resultValue = document.getElementById('result-value');
  const resultDetail = document.getElementById('result-detail');
  const copyButton = document.getElementById('copy-result');
  const copyStatus = document.getElementById('copy-status');
  const errorBox = document.getElementById('calc-error');
  const calculateButton = document.getElementById('calculate-btn');
  const resetButton = document.getElementById('reset-btn');

  const fieldIds = {
    what: ['part', 'whole'],
    of: ['percent-of', 'number-base'],
    change: ['original-amount', 'new-amount'],
    discount: ['original-price', 'discount-percent']
  };

  function getActiveMode() {
    const checked = document.querySelector('input[name="calc-mode"]:checked');
    return checked ? checked.value : 'what';
  }

  function setPrompt() {
    resultValue.textContent = 'Enter values to calculate';
    resultDetail.textContent = 'Choose a calculation type and fill in all fields.';
    copyButton.disabled = true;
  }

  function setResult(value, detail) {
    resultValue.textContent = value;
    resultDetail.textContent = detail;
    copyButton.disabled = false;
  }

  function clearError() {
    errorBox.hidden = true;
    errorBox.textContent = '';
    panels.forEach(function (panel) {
      panel.querySelectorAll('input').forEach(function (input) {
        input.removeAttribute('aria-invalid');
      });
    });
  }

  function setError(message, mode) {
    errorBox.hidden = false;
    errorBox.textContent = message;
    const panel = panelsByMode.get(mode);
    if (panel) {
      panel.querySelectorAll('input').forEach(function (input) {
        input.setAttribute('aria-invalid', 'true');
      });
    }
    resultValue.textContent = '—';
    resultDetail.textContent = 'Correct the highlighted fields to calculate.';
    copyButton.disabled = true;
  }

  function readValues(mode) {
    const values = {};
    fieldIds[mode].forEach(function (id) {
      const element = document.getElementById(id);
      const raw = element.value.trim();
      if (raw === '') return { incomplete: true };
      const value = Number(raw);
      if (!Number.isFinite(value)) return { invalid: true };
      values[id] = value;
    });
    return { values: values };
  }

  function calculateResult(mode, values) {
    if (mode === 'what') {
      if (values.whole === 0) {
        return { error: 'The whole number cannot be zero.' };
      }
      const percent = values.part / values.whole * 100;
      return {
        value: HandyKit.formatPercent(percent),
        detail: HandyKit.formatNumber(values.part) + ' is ' +
          HandyKit.formatPercent(percent) + ' of ' +
          HandyKit.formatNumber(values.whole) + '.'
      };
    }

    if (mode === 'of') {
      const result = values['percent-of'] / 100 * values['number-base'];
      return {
        value: HandyKit.formatNumber(result),
        detail: HandyKit.formatPercent(values['percent-of']) + ' of ' +
          HandyKit.formatNumber(values['number-base']) + ' is ' +
          HandyKit.formatNumber(result) + '.'
      };
    }

    if (mode === 'change') {
      const original = values['original-amount'];
      const next = values['new-amount'];

      if (original <= 0) {
        return { error: 'The original amount must be greater than zero.' };
      }

      const difference = next - original;
      const change = difference / original * 100;

      let detail;
      if (difference > 0) {
        detail = 'Increase of ' + HandyKit.formatNumber(difference) +
          ' (from ' + HandyKit.formatNumber(original) + ' to ' +
          HandyKit.formatNumber(next) + ').';
      } else if (difference < 0) {
        detail = 'Decrease of ' + HandyKit.formatNumber(Math.abs(difference)) +
          ' (from ' + HandyKit.formatNumber(original) + ' to ' +
          HandyKit.formatNumber(next) + ').';
      } else {
        detail = 'No change (both amounts are ' +
          HandyKit.formatNumber(original) + ').';
      }

      let value;
      if (change > 0) {
        value = '+' + HandyKit.formatPercent(change);
      } else if (change < 0) {
        value = '-' + HandyKit.formatPercent(Math.abs(change));
      } else {
        value = HandyKit.formatPercent(change);
      }

      return { value: value, detail: detail };
    }

    const originalPrice = values['original-price'];
    const discount = values['discount-percent'];

    if (originalPrice < 0) {
      return { error: 'The original price cannot be negative.' };
    }
    if (discount < 0 || discount > 100) {
      return { error: 'Discount percent must be between 0 and 100.' };
    }

    const savings = originalPrice * discount / 100;
    const salePrice = originalPrice - savings;

    return {
      value: HandyKit.formatNumber(salePrice),
      detail: 'You save ' + HandyKit.formatNumber(savings) +
        ' with ' + HandyKit.formatPercent(discount) + ' off. Sale price: ' +
        HandyKit.formatNumber(salePrice) + '.'
    };
  }

  function calculate(live) {
    const mode = getActiveMode();
    clearError();
    const read = readValues(mode);

    if (read.incomplete) {
      if (live) {
        setPrompt();
      } else {
        setError('Please fill in all fields.', mode);
      }
      return;
    }

    if (read.invalid) {
      setError('Please enter valid numbers.', mode);
      return;
    }

    const result = calculateResult(mode, read.values);
    if (result.error) {
      setError(result.error, mode);
      return;
    }

    setResult(result.value, result.detail);
  }

  function showMode(mode, reset) {
    panels.forEach(function (panel) {
      panel.hidden = panel.dataset.calcPanel !== mode;
    });
    modeInputs.forEach(function (radio) {
      radio.checked = radio.value === mode;
    });
    clearError();
    if (reset) {
      setPrompt();
    } else {
      calculate(true);
    }
  }

  modeInputs.forEach(function (radio) {
    radio.addEventListener('change', function () {
      if (radio.checked) showMode(radio.value, true);
    });
  });

  panels.forEach(function (panel) {
    panel.querySelectorAll('input').forEach(function (input) {
      input.addEventListener('input', function () {
        calculate(true);
      });
    });
  });

  calculateButton.addEventListener('click', function () {
    calculate(false);
  });

  resetButton.addEventListener('click', function () {
    modeInputs.forEach(function (radio) {
      radio.checked = radio.value === 'what';
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.dataset.calcPanel !== 'what';
    });
    fieldIds.what.concat(fieldIds.of, fieldIds.change, fieldIds.discount).forEach(function (id) {
      const element = document.getElementById(id);
      if (element) element.value = '';
    });
    clearError();
    setPrompt();
    const firstInput = document.getElementById('part');
    if (firstInput) firstInput.focus();
  });

  copyButton.addEventListener('click', function () {
    const text = resultValue.textContent + (resultDetail.textContent ? '\n' + resultDetail.textContent : '');
    HandyKit.copyText(text, {
      successMessage: 'Copied result.',
      fallbackMessage: 'Copy failed. The result is selected; use your browser’s Copy command.',
      onFailure: function () {
        const resultCard = document.querySelector('.result-card');
        if (!resultCard) return;
        const range = document.createRange();
        range.selectNodeContents(resultCard);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }).then(function (result) {
      copyStatus.textContent = result.message;
      copyStatus.classList.toggle('is-success', result.ok);
      copyStatus.classList.toggle('is-error', !result.ok);
    });
  });

  showMode('what', true);
})();

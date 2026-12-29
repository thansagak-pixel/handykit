(function () {
  'use strict';

  const el_status = document.getElementById('status');
  const el_copyBtn = document.getElementById('copy-btn');
  const el_copyStatus = document.getElementById('copy-status');
  const el_outputText = document.getElementById('output-text');
  const el_outputMeta = document.getElementById('output-meta');
  const el_resultGrid = document.getElementById('result-grid');
  const el_amount = document.getElementById('amount');
  const el_rate = document.getElementById('rate');
  const el_mode = document.getElementById('mode');

  function setStatus(message, type) {
    el_status.textContent = message;
    el_status.classList.toggle('is-success', type === 'success');
    el_status.classList.toggle('is-error', type === 'error');
  }

  function clearOutput() {
    el_resultGrid.innerHTML = '';
    el_outputText.value = '';
    el_copyBtn.disabled = true;
    el_outputMeta.textContent = 'No result yet.';
    el_copyStatus.textContent = '';
  }

  function showStats(items) {
    el_resultGrid.innerHTML = '';
    items.forEach(function (item) {
      const card = document.createElement('div');
      card.className = 'stat-card';
      const label = document.createElement('div');
      label.className = 'stat-label';
      label.textContent = item.label;
      const valueEl = document.createElement('div');
      valueEl.className = 'stat-value';
      valueEl.textContent = item.value;
      card.appendChild(label);
      card.appendChild(valueEl);
      el_resultGrid.appendChild(card);
    });
  }

  function showText(text) {
    el_outputText.value = text;
    el_copyBtn.disabled = text === '';
    el_outputMeta.textContent = text ? text.length + ' characters' : 'No result yet.';
  }

  function fail(message) {
    clearOutput();
    setStatus(message, 'error');
  }

  function run() {
    if (!el_amount.value.trim() || !el_rate.value.trim()) { fail('Enter an amount and a tax rate.'); return; }
    const amountValue = Number(el_amount.value);
    const rateValue = Number(el_rate.value);
    if (!Number.isFinite(amountValue) || !Number.isFinite(rateValue)) { fail('Enter an amount and a tax rate.'); return; }
    if (amountValue < 0) { fail('The amount cannot be negative.'); return; }
    if (rateValue < 0 || rateValue > 100) { fail('The tax rate must be between 0 and 100 percent.'); return; }
    let net, tax, gross;
    if (el_mode.value === 'inclusive') {
      gross = amountValue;
      net = amountValue / (1 + rateValue / 100);
      tax = gross - net;
    } else {
      net = amountValue;
      tax = amountValue * (rateValue / 100);
      gross = net + tax;
    }
    showStats([
      { label: 'Net', value: net.toFixed(2) },
      { label: 'Tax', value: tax.toFixed(2) },
      { label: 'Gross', value: gross.toFixed(2) }
    ]);
    showText('Net (before tax): ' + net.toFixed(2) +
      '\nTax at ' + rateValue + '%: ' + tax.toFixed(2) +
      '\nGross (after tax): ' + gross.toFixed(2));
    setStatus('Tax calculated.', 'success');
  }

  function resetInputs() {
    document.querySelectorAll('.tool-panel input, .tool-panel textarea').forEach(function (el) {
      if (el.readOnly) return;
      if (el.type === 'checkbox' || el.type === 'radio') return;
      el.value = el.dataset.default || '';
    });
    if (typeof resetSelects === 'function') resetSelects();
  }

  document.getElementById('run-btn').addEventListener('click', run);
  document.getElementById('clear-btn').addEventListener('click', function () {
    resetInputs();
    clearOutput();
    setStatus('Enter the amount and the tax rate.', '');
  });

  el_copyBtn.addEventListener('click', function () {
    const text = el_outputText.value || el_resultGrid.innerText;
    if (!text) { setStatus('Nothing to copy.', 'error'); return; }
    HandyKit.copyText(text, {
      successMessage: 'Copied result.',
      fallbackMessage: 'Copy failed. The result is selected; use your browser\u2019s Copy command.',
      onFailure: function () { el_outputText.focus(); el_outputText.select(); }
    }).then(function (result) {
      el_copyStatus.textContent = result.message;
      el_copyStatus.classList.toggle('is-success', result.ok);
      el_copyStatus.classList.toggle('is-error', !result.ok);
    });
  });

  if (typeof init === 'function') init();
})();

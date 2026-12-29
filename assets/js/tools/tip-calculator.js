(function () {
  'use strict';

  const el_status = document.getElementById('status');
  const el_copyBtn = document.getElementById('copy-btn');
  const el_copyStatus = document.getElementById('copy-status');
  const el_outputText = document.getElementById('output-text');
  const el_outputMeta = document.getElementById('output-meta');
  const el_resultGrid = document.getElementById('result-grid');
  const el_bill = document.getElementById('bill');
  const el_tip = document.getElementById('tip');
  const el_people = document.getElementById('people');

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
    if (!el_bill.value.trim() || !el_tip.value.trim() || !el_people.value.trim()) {
      fail('Enter a bill, a tip, and a number of people.');
      return;
    }
    const billValue = Number(el_bill.value);
    const tipValue = Number(el_tip.value);
    const peopleValue = Number(el_people.value);
    if (!Number.isFinite(billValue) || !Number.isFinite(tipValue) || !Number.isFinite(peopleValue)) {
      fail('Enter a bill, a tip, and a number of people.');
      return;
    }
    if (billValue < 0) { fail('The bill cannot be negative.'); return; }
    if (tipValue < 0 || tipValue > 100) { fail('The tip must be between 0 and 100 percent.'); return; }
    if (peopleValue < 1) { fail('There must be at least one person.'); return; }
    const personCount = Math.floor(peopleValue);
    const tipAmount = billValue * (tipValue / 100);
    const total = billValue + tipAmount;
    showStats([
      { label: 'Tip', value: tipAmount.toFixed(2) },
      { label: 'Total', value: total.toFixed(2) },
      { label: 'Per person', value: (total / personCount).toFixed(2) }
    ]);
    showText('Bill: ' + billValue.toFixed(2) +
      '\nTip at ' + tipValue + '%: ' + tipAmount.toFixed(2) +
      '\nTotal: ' + total.toFixed(2) +
      '\nSplit ' + personCount + ' ways: ' + (total / personCount).toFixed(2) + ' each');
    setStatus('Tip calculated.', 'success');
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
    setStatus('Enter the bill, tip percentage, and number of people.', '');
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

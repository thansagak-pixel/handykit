(function () {
  'use strict';

  const el_status = document.getElementById('status');
  const el_copyBtn = document.getElementById('copy-btn');
  const el_copyStatus = document.getElementById('copy-status');
  const el_outputText = document.getElementById('output-text');
  const el_outputMeta = document.getElementById('output-meta');
  const el_resultGrid = document.getElementById('result-grid');
  const el_numbers = document.getElementById('numbers');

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
    const list = HandyKitLib.stats.numbers(el_numbers.value);
    if (list.length === 0) { fail('Enter at least one number.'); return; }
    const med = HandyKitLib.stats.median(list);
    const sorted = list.slice().sort(function (a, b) { return a - b; });
    showStats([
      { label: 'Median', value: HandyKitLib.stats.format(med) },
      { label: 'Count', value: String(list.length) },
      { label: 'Mean', value: HandyKitLib.stats.format(HandyKitLib.stats.average(list)) }
    ]);
    showText('Sorted: ' + sorted.join(', ') +
      '\nMedian: ' + HandyKitLib.stats.format(med) +
      (list.length % 2 === 0
        ? '\nEven count, so the median is the average of the two middle values.'
        : '\nOdd count, so the median is the middle value.'));
    setStatus('Median calculated.', 'success');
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
    setStatus('Enter numbers separated by spaces, commas, or new lines.', '');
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

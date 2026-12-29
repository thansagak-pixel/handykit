(function () {
  'use strict';

  const el_status = document.getElementById('status');
  const el_copyBtn = document.getElementById('copy-btn');
  const el_copyStatus = document.getElementById('copy-status');
  const el_outputText = document.getElementById('output-text');
  const el_outputMeta = document.getElementById('output-meta');
  const el_resultGrid = document.getElementById('result-grid');
  const el_numbers = document.getElementById('numbers');
  const el_kind = document.getElementById('kind');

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
    if (list.length < 2) { fail('Enter at least two numbers.'); return; }
    const sample = el_kind.value === 'sample';
    const sd = HandyKitLib.stats.standardDeviation(list, sample);
    const variance = HandyKitLib.stats.variance(list, sample);
    const mean = HandyKitLib.stats.average(list);
    const label = sample ? 'Sample SD (n−1)' : 'Population SD (n)';
    showStats([
      { label: label, value: HandyKitLib.stats.format(sd) },
      { label: 'Variance', value: HandyKitLib.stats.format(variance) },
      { label: 'Mean', value: HandyKitLib.stats.format(mean) },
      { label: 'Count', value: String(list.length) }
    ]);
    showText('Count: ' + list.length +
      '\nMean: ' + HandyKitLib.stats.format(mean) +
      '\nMethod: ' + (sample ? 'sample (divides by n - 1)' : 'population (divides by n)') +
      '\nStandard deviation: ' + HandyKitLib.stats.format(sd) +
      '\nVariance: ' + HandyKitLib.stats.format(variance) +
      '\nMin: ' + HandyKitLib.stats.format(Math.min.apply(null, list)) +
      '\nMax: ' + HandyKitLib.stats.format(Math.max.apply(null, list)));
    setStatus('Deviation calculated.', 'success');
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

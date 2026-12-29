(function () {
  'use strict';

  const el_status = document.getElementById('status');
  const el_copyBtn = document.getElementById('copy-btn');
  const el_copyStatus = document.getElementById('copy-status');
  const el_outputText = document.getElementById('output-text');
  const el_outputMeta = document.getElementById('output-meta');
  const el_resultGrid = document.getElementById('result-grid');
  const el_value = document.getElementById('value');
  const el_fromUnit = document.getElementById('fromUnit');
  const el_toUnit = document.getElementById('toUnit');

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

  function resetSelects() {
    el_fromUnit.value = 'c';
    el_toUnit.value = 'f';
  }

  function run() {
    if (!el_value.value.trim()) { fail('Enter a temperature.'); return; }
    const raw = Number(el_value.value);
    if (!Number.isFinite(raw)) { fail('Enter a temperature.'); return; }
    if (el_fromUnit.value === 'k' && raw < 0) { fail('Kelvin cannot be negative.'); return; }
    const result = HandyKitLib.units.convert('temperature', raw, el_fromUnit.value, el_toUnit.value);
    if (result === null) { fail('Choose a valid pair of units.'); return; }
    if (el_toUnit.value === 'k' && result < 0) {
      fail('That temperature is below absolute zero, so it cannot be expressed in Kelvin.');
      return;
    }
    const formatted = HandyKitLib.units.format(result);
    const celsius = HandyKitLib.units.convert('temperature', raw, el_fromUnit.value, 'c');
    const kelvin = HandyKitLib.units.convert('temperature', raw, el_fromUnit.value, 'k');
    showStats([
      { label: 'Result', value: formatted + ' ' + el_toUnit.options[el_toUnit.selectedIndex].textContent.split(' (')[0] },
      { label: 'Celsius', value: HandyKitLib.units.format(celsius) + ' °C' },
      { label: 'Kelvin', value: HandyKitLib.units.format(kelvin) + ' K' }
    ]);
    showText(raw + ' ' + el_fromUnit.options[el_fromUnit.selectedIndex].textContent + ' = ' + formatted + ' ' +
      el_toUnit.options[el_toUnit.selectedIndex].textContent);
    setStatus('Converted.', 'success');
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
    setStatus('Enter a temperature and choose the units.', '');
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

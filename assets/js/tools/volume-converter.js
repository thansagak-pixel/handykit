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

  function init() {
    const units = HandyKitLib.units.listUnits('volume');
    units.forEach(function (unit) {
      el_fromUnit.add(new Option(unit.name, unit.id));
      el_toUnit.add(new Option(unit.name, unit.id));
    });
    el_fromUnit.selectedIndex = 0;
    el_toUnit.selectedIndex = units.length > 1 ? 1 : 0;
  }

  function resetSelects() {
    el_fromUnit.selectedIndex = 0;
    el_toUnit.selectedIndex = el_toUnit.options.length > 1 ? 1 : 0;
  }

  function run() {
    if (!el_value.value.trim()) { fail('Enter a number to convert.'); return; }
    const inputValue = Number(el_value.value);
    if (!Number.isFinite(inputValue)) { fail('Enter a number to convert.'); return; }
    const result = HandyKitLib.units.convert('volume', inputValue, el_fromUnit.value, el_toUnit.value);
    if (result === null) { fail('Choose a valid pair of units.'); return; }
    const fromLabel = el_fromUnit.options[el_fromUnit.selectedIndex].textContent;
    const toLabel = el_toUnit.options[el_toUnit.selectedIndex].textContent;
    const formatted = HandyKitLib.units.format(result);
    showStats([
      { label: 'Result', value: formatted },
      { label: 'From', value: fromLabel },
      { label: 'To', value: toLabel }
    ]);
    showText(inputValue + ' ' + fromLabel + ' = ' + formatted + ' ' + toLabel);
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
    setStatus('Enter a value and choose the units.', '');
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

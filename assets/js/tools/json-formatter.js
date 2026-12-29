(function () {
  'use strict';

  const input = document.getElementById('input-text');
  const indent = document.getElementById('indent');
  const output = document.getElementById('output-text');
  const beautifyBtn = document.getElementById('beautify-btn');
  const minifyBtn = document.getElementById('minify-btn');
  const validateBtn = document.getElementById('validate-btn');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const status = document.getElementById('status');
  const copyStatus = document.getElementById('copy-status');
  const meta = document.getElementById('output-meta');

  function parse() {
    const raw = input.value.trim();
    if (!raw) throw new Error('Enter some JSON first.');
    try {
      return JSON.parse(raw);
    } catch (error) {
      throw new Error(error.message || 'Invalid JSON.');
    }
  }

  function indentString() {
    if (indent.value === 'tab') return '\t';
    return ' '.repeat(Number(indent.value));
  }

  function setStatus(message, type) {
    status.textContent = message;
    status.classList.toggle('is-success', type === 'success');
    status.classList.toggle('is-error', type === 'error');
  }

  function updateMeta() {
    if (!output.value) { meta.textContent = 'No output yet.'; return; }
    const lines = output.value.split('\n').length;
    meta.textContent = lines + (lines === 1 ? ' line' : ' lines') + ' · ' + output.value.length + ' characters';
  }

  function beautify() {
    try {
      const data = parse();
      output.value = JSON.stringify(data, null, indentString());
      copyBtn.disabled = false;
      setStatus('Valid JSON formatted.', 'success');
      updateMeta();
    } catch (error) {
      output.value = '';
      copyBtn.disabled = true;
      setStatus(error.message, 'error');
      updateMeta();
    }
  }

  function minify() {
    try {
      const data = parse();
      output.value = JSON.stringify(data);
      copyBtn.disabled = false;
      setStatus('JSON minified.', 'success');
      updateMeta();
    } catch (error) {
      output.value = '';
      copyBtn.disabled = true;
      setStatus(error.message, 'error');
      updateMeta();
    }
  }

  function validate() {
    try {
      parse();
      setStatus('Valid JSON.', 'success');
    } catch (error) {
      setStatus(error.message, 'error');
    }
  }

  beautifyBtn.addEventListener('click', beautify);
  minifyBtn.addEventListener('click', minify);
  validateBtn.addEventListener('click', validate);
  clearBtn.addEventListener('click', function () {
    input.value = '';
    output.value = '';
    copyBtn.disabled = true;
    setStatus('Enter JSON and choose an action.', '');
    updateMeta();
    input.focus();
  });
  copyBtn.addEventListener('click', function () {
    if (!output.value) { setStatus('Nothing to copy.', 'error'); return; }
    HandyKit.copyText(output.value, {
      successMessage: 'Copied JSON.',
      fallbackMessage: 'Copy failed. The JSON is selected; use your browser’s Copy command.',
      onFailure: function () { output.focus(); output.select(); }
    }).then(function (result) {
      copyStatus.textContent = result.message;
      copyStatus.classList.toggle('is-success', result.ok);
      copyStatus.classList.toggle('is-error', !result.ok);
    });
  });
  input.addEventListener('input', function () {
    copyStatus.textContent = '';
    if (!output.value) return;
    output.value = '';
    copyBtn.disabled = true;
    setStatus('JSON changed. Choose an action again.', '');
    updateMeta();
  });
  updateMeta();
})();

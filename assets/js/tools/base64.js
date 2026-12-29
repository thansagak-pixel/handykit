(function () {
  'use strict';

  const input = document.getElementById('input-text');
  const mode = document.getElementById('mode');
  const output = document.getElementById('output-text');
  const runBtn = document.getElementById('run-btn');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const status = document.getElementById('status');
  const copyStatus = document.getElementById('copy-status');
  const meta = document.getElementById('output-meta');

  function setStatus(message, type) {
    status.textContent = message;
    status.classList.toggle('is-success', type === 'success');
    status.classList.toggle('is-error', type === 'error');
  }

  function updateMeta() {
    if (!output.value) { meta.textContent = 'No result yet.'; return; }
    meta.textContent = output.value.length + ' characters';
  }

  function run() {
    if (!input.value.trim()) {
      output.value = '';
      copyBtn.disabled = true;
      setStatus('Enter text or Base64 first.', 'error');
      updateMeta();
      return;
    }
    try {
      if (mode.value === 'encode') {
        output.value = btoa(unescape(encodeURIComponent(input.value)));
      } else {
        const cleaned = input.value.replace(/\s+/g, '');
        output.value = decodeURIComponent(escape(atob(cleaned)));
      }
      copyBtn.disabled = false;
      setStatus('Done.', 'success');
      updateMeta();
    } catch (error) {
      output.value = '';
      copyBtn.disabled = true;
      setStatus('Invalid input for the selected mode.', 'error');
      updateMeta();
    }
  }

  runBtn.addEventListener('click', run);
  clearBtn.addEventListener('click', function () {
    input.value = '';
    output.value = '';
    copyBtn.disabled = true;
    setStatus('Enter text or Base64 first.', '');
    updateMeta();
    input.focus();
  });
  copyBtn.addEventListener('click', function () {
    if (!output.value) { setStatus('Nothing to copy.', 'error'); return; }
    HandyKit.copyText(output.value, {
      successMessage: 'Copied result.',
      fallbackMessage: 'Copy failed. The result is selected; use your browser’s Copy command.',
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
    setStatus('Input changed. Run again to update the result.', '');
    updateMeta();
  });
  updateMeta();
})();

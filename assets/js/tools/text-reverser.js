(function () {
  'use strict';

  const input = document.getElementById('input-text');
  const mode = document.getElementById('reverse-mode');
  const output = document.getElementById('output-text');
  const reverseBtn = document.getElementById('reverse-btn');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const status = document.getElementById('status');
  const copyStatus = document.getElementById('copy-status');
  const meta = document.getElementById('output-meta');

  function reverseWhole(value) {
    return Array.from(value).reverse().join('');
  }

  function reverseLines(value) {
    return value.split('\n').map(reverseWhole).join('\n');
  }

  function reverseWords(value) {
    return value.split(/\s+/).reverse().join(' ');
  }

  function reverse(value, target) {
    if (target === 'lines') return reverseLines(value);
    if (target === 'words') return reverseWords(value);
    return reverseWhole(value);
  }

  function setStatus(message, type) {
    status.textContent = message;
    status.classList.toggle('is-success', type === 'success');
    status.classList.toggle('is-error', type === 'error');
  }

  function updateMeta() {
    if (!output.value) { meta.textContent = 'No reverse yet.'; return; }
    const chars = Array.from(output.value).length;
    meta.textContent = chars + ' characters';
  }

  function run() {
    if (!input.value.trim()) {
      output.value = '';
      copyBtn.disabled = true;
      setStatus('Enter some text first.', 'error');
      updateMeta();
      return;
    }
    output.value = reverse(input.value, mode.value);
    copyBtn.disabled = false;
    setStatus('Reversed.', 'success');
    updateMeta();
  }

  reverseBtn.addEventListener('click', run);
  clearBtn.addEventListener('click', function () {
    input.value = '';
    output.value = '';
    copyBtn.disabled = true;
    setStatus('Enter text and choose a reverse mode.', '');
    updateMeta();
    input.focus();
  });
  copyBtn.addEventListener('click', function () {
    if (!output.value) { setStatus('Nothing to copy.', 'error'); return; }
    HandyKit.copyText(output.value, {
      successMessage: 'Copied reversed text.',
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
    setStatus('Text changed. Reverse again to update the result.', '');
    updateMeta();
  });
  updateMeta();
})();

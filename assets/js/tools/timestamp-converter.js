(function () {
  'use strict';

  const input = document.getElementById('input-text');
  const param1 = document.getElementById('param1');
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
    const val = input.value.trim();
    if (!val) { output.value=''; copyBtn.disabled=true; setStatus('Enter a timestamp or date.','error'); updateMeta(); return; }
    const num = Number(val);
    let date;
    if (!isNaN(num)) {
      // treat as seconds if 10 digits, ms if 13
      date = new Date(num.toString().length === 10 ? num*1000 : num);
    } else {
      date = new Date(val);
    }
    if (isNaN(date.getTime())) { output.value=''; copyBtn.disabled=true; setStatus('Invalid input.','error'); updateMeta(); return; }
    output.value = 'UTC: ' + date.toISOString() + '\nLocal: ' + date.toString() + '\nUnix (s): ' + Math.floor(date.getTime()/1000) + '\nUnix (ms): ' + date.getTime();
    copyBtn.disabled = false;
    setStatus('Converted.','success');
    updateMeta();
  }

  runBtn.addEventListener('click', run);
  clearBtn.addEventListener('click', function () {
    input.value = '';
    if (param1) param1.value = '';
    output.value = '';
    copyBtn.disabled = true;
    setStatus('Enter input and run.', '');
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
    setStatus('Input changed. Run again to update.', '');
    updateMeta();
  });
  updateMeta();
})();

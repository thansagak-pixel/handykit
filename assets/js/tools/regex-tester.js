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
    const pattern = param1.value.trim();
    if (!pattern) { output.value=''; copyBtn.disabled=true; setStatus('Enter a regex in the option field.','error'); updateMeta(); return; }
    if (!input.value.trim()) { output.value=''; copyBtn.disabled=true; setStatus('Enter test text first.','error'); updateMeta(); return; }
    try {
      const re = new RegExp(pattern, 'g');
      const matches = input.value.match(re) || [];
      output.value = matches.length + ' match(es):\n' + matches.join('\n');
      copyBtn.disabled = false;
      setStatus(matches.length + ' match(es) found.','success');
    } catch (e) {
      output.value=''; copyBtn.disabled=true; setStatus('Invalid regex: '+e.message,'error');
    }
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

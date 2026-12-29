(function () {
  'use strict';

  const input = document.getElementById('input-text');
  const findInput = document.getElementById('find-text');
  const replaceInput = document.getElementById('replace-text');
  const caseSelect = document.getElementById('case-sensitive');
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
    const find = findInput.value;
    if (!find) { output.value=''; copyBtn.disabled=true; setStatus('Enter a search term.','error'); updateMeta(); return; }
    if (!input.value) { output.value=''; copyBtn.disabled=true; setStatus('Enter text first.','error'); updateMeta(); return; }
    const flags = caseSelect.value === 'yes' ? 'g' : 'gi';
    try {
      const escaped = find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(escaped, flags);
      const count = (input.value.match(re) || []).length;
      output.value = input.value.replace(re, replaceInput.value);
      copyBtn.disabled = false;
      setStatus(count + ' replacement(s).', 'success');
    } catch (e) {
      output.value=''; copyBtn.disabled=true; setStatus('Error: '+e.message,'error');
    }
    updateMeta();
  }

  runBtn.addEventListener('click', run);
  clearBtn.addEventListener('click', function () {
    input.value=''; findInput.value=''; replaceInput.value=''; output.value=''; copyBtn.disabled=true;
    setStatus('Enter text and a search term.',''); updateMeta(); input.focus();
  });
  copyBtn.addEventListener('click', function () {
    if (!output.value) { setStatus('Nothing to copy.','error'); return; }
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
    output.value=''; copyBtn.disabled=true; setStatus('Input changed. Run again to update.',''); updateMeta();
  });
  updateMeta();
})();

(function () {
  'use strict';

  const input = document.getElementById('input-text');
  const mode = document.getElementById('case-mode');
  const output = document.getElementById('output-text');
  const convertBtn = document.getElementById('convert-btn');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const status = document.getElementById('status');
  const copyStatus = document.getElementById('copy-status');
  const meta = document.getElementById('output-meta');

  function titleCase(value) {
    return value.replace(/[A-Za-z]+(['’][A-Za-z]+)?/g, function (word) {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });
  }

  function sentenceCase(value) {
    return value.replace(/(^|[.!?]\s*)([a-z])/g, function (lead, letter) {
      return lead + letter.toUpperCase();
    });
  }

  function convert(value, target) {
    if (target === 'uppercase') return value.toUpperCase();
    if (target === 'lowercase') return value.toLowerCase();
    if (target === 'title') return titleCase(value);
    if (target === 'sentence') {
      return value.replace(/(^|\.\s+|\?\s+|!\s+)([a-z])/g, function (match, lead) {
        return lead + lead.slice(-1).toUpperCase() + match.slice(lead.length + 1);
      });
    }
    if (target === 'alternating') {
      let upper = false;
      return value.replace(/[A-Za-z]/g, function (letter) {
        const next = upper ? letter.toUpperCase() : letter.toLowerCase();
        upper = !upper;
        return next;
      });
    }
    return value;
  }

  function setStatus(message, type) {
    status.textContent = message;
    status.classList.toggle('is-success', type === 'success');
    status.classList.toggle('is-error', type === 'error');
  }

  function updateMeta() {
    if (!output.value) { meta.textContent = 'No conversion yet.'; return; }
    const lines = output.value.split('\n').length;
    meta.textContent = lines + (lines === 1 ? ' line' : ' lines') + ' · ' + output.value.length + ' characters';
  }

  function run() {
    if (!input.value.trim()) {
      output.value = '';
      copyBtn.disabled = true;
      setStatus('Enter some text first.', 'error');
      updateMeta();
      return;
    }
    output.value = convert(input.value, mode.value);
    copyBtn.disabled = false;
    setStatus('Converted.', 'success');
    updateMeta();
  }

  convertBtn.addEventListener('click', run);
  clearBtn.addEventListener('click', function () {
    input.value = '';
    output.value = '';
    copyBtn.disabled = true;
    setStatus('Enter text and choose a conversion.', '');
    updateMeta();
    input.focus();
  });
  copyBtn.addEventListener('click', function () {
    if (!output.value) { setStatus('Nothing to copy.', 'error'); return; }
    HandyKit.copyText(output.value, {
      successMessage: 'Copied converted text.',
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
    setStatus('Text changed. Convert again to update the result.', '');
    updateMeta();
  });
  updateMeta();
})();

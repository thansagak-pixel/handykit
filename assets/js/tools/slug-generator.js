(function () {
  'use strict';

  const input = document.getElementById('input-text');
  const separator = document.getElementById('separator');
  const output = document.getElementById('output-text');
  const slugBtn = document.getElementById('slug-btn');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const status = document.getElementById('status');
  const copyStatus = document.getElementById('copy-status');
  const meta = document.getElementById('output-meta');

  function slugify(value, sep) {
    return value
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, sep)
      .replace(new RegExp('^' + sep + '+|' + sep + '+$', 'g'), '')
      .replace(new RegExp(sep + sep + '+', 'g'), sep);
  }

  function setStatus(message, type) {
    status.textContent = message;
    status.classList.toggle('is-success', type === 'success');
    status.classList.toggle('is-error', type === 'error');
  }

  function updateMeta() {
    if (!output.value) { meta.textContent = 'No slug yet.'; return; }
    meta.textContent = output.value.length + ' characters';
  }

  function run() {
    if (!input.value.trim()) {
      output.value = '';
      copyBtn.disabled = true;
      setStatus('Enter some text first.', 'error');
      updateMeta();
      return;
    }
    output.value = slugify(input.value, separator.value) || 'untitled';
    copyBtn.disabled = false;
    setStatus('Slug generated.', 'success');
    updateMeta();
  }

  slugBtn.addEventListener('click', run);
  clearBtn.addEventListener('click', function () {
    input.value = '';
    output.value = '';
    copyBtn.disabled = true;
    setStatus('Enter text and select Generate slug.', '');
    updateMeta();
    input.focus();
  });
  copyBtn.addEventListener('click', function () {
    if (!output.value) { setStatus('Nothing to copy.', 'error'); return; }
    HandyKit.copyText(output.value, {
      successMessage: 'Copied slug.',
      fallbackMessage: 'Copy failed. The slug is selected; use your browser’s Copy command.',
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
    setStatus('Text changed. Generate again to update the slug.', '');
    updateMeta();
  });
  separator.addEventListener('change', function () {
    if (!output.value) return;
    output.value = slugify(input.value, separator.value) || 'untitled';
    setStatus('Slug regenerated.', 'success');
    updateMeta();
  });
  updateMeta();
})();

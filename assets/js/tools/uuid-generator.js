(function () {
  'use strict';

  const countInput = document.getElementById('count');
  const uppercaseInput = document.getElementById('uppercase');
  const output = document.getElementById('output-text');
  const generateBtn = document.getElementById('generate-btn');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const status = document.getElementById('status');
  const copyStatus = document.getElementById('copy-status');
  const meta = document.getElementById('output-meta');

  function randomUuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    return hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-' + hex.slice(12, 16) + '-' + hex.slice(16, 20) + '-' + hex.slice(20);
  }

  function generate() {
    let count = Number(countInput.value);
    if (!Number.isInteger(count) || count < 1) count = 1;
    if (count > 100) count = 100;
    countInput.value = count;
    const upper = uppercaseInput.value === 'true';
    const values = [];
    for (let i = 0; i < count; i++) values.push(randomUuid());
    output.value = values.map(function (id) { return upper ? id.toUpperCase() : id; }).join('\n');
    copyBtn.disabled = false;
    status.textContent = count + (count === 1 ? ' UUID generated.' : ' UUIDs generated.');
    status.classList.remove('is-error');
    meta.textContent = count + (count === 1 ? ' UUID' : ' UUIDs') + ' · ' + output.value.length + ' characters';
  }

  generateBtn.addEventListener('click', generate);
  clearBtn.addEventListener('click', function () {
    output.value = '';
    copyBtn.disabled = true;
    status.textContent = 'Choose a count and generate UUIDs.';
    status.classList.remove('is-error');
    meta.textContent = 'No UUIDs yet.';
    generateBtn.focus();
  });
  copyBtn.addEventListener('click', function () {
    if (!output.value) { status.textContent = 'Nothing to copy.'; status.classList.add('is-error'); return; }
    HandyKit.copyText(output.value, {
      successMessage: 'Copied UUIDs.',
      fallbackMessage: 'Copy failed. The UUIDs are selected; use your browser’s Copy command.',
      onFailure: function () { output.focus(); output.select(); }
    }).then(function (result) {
      copyStatus.textContent = result.message;
      copyStatus.classList.toggle('is-success', result.ok);
      copyStatus.classList.toggle('is-error', !result.ok);
    });
  });
})();

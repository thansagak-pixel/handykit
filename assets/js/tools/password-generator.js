(function () {
  'use strict';

  const lengthInput = document.getElementById('length');
  const lengthValue = document.getElementById('length-value');
  const upper = document.getElementById('use-upper');
  const lower = document.getElementById('use-lower');
  const numbers = document.getElementById('use-numbers');
  const symbols = document.getElementById('use-symbols');
  const output = document.getElementById('output-text');
  const generateBtn = document.getElementById('generate-btn');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const status = document.getElementById('status');
  const copyStatus = document.getElementById('copy-status');
  const strength = document.getElementById('strength');

  const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const LOWER = 'abcdefghijklmnopqrstuvwxyz';
  const NUMBERS = '0123456789';
  const SYMBOLS = '!@#$%^&*()_+-=[]{};:,.?/';

  function randomInt(max) {
    if (window.crypto && crypto.getRandomValues) {
      const values = new Uint32Array(1);
      crypto.getRandomValues(values);
      return values[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function pick(chars) {
    return chars.charAt(randomInt(chars.length));
  }

  function generate() {
    let length = Number(lengthInput.value);
    if (!Number.isInteger(length) || length < 8) length = 8;
    if (length > 64) length = 64;
    lengthInput.value = length;
    lengthValue.textContent = length;

    const sets = [];
    if (upper.checked) sets.push(UPPER);
    if (lower.checked) sets.push(LOWER);
    if (numbers.checked) sets.push(NUMBERS);
    if (symbols.checked) sets.push(SYMBOLS);

    if (sets.length === 0) {
      output.value = '';
      copyBtn.disabled = true;
      status.textContent = 'Select at least one character type.';
      status.classList.add('is-error');
      strength.textContent = 'No password.';
      return;
    }

    const all = sets.join('');
    const chars = sets.map(pick);
    while (chars.length < length) chars.push(pick(all));
    // Shuffle to avoid guaranteed positions.
    for (let i = chars.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      const tmp = chars[i];
      chars[i] = chars[j];
      chars[j] = tmp;
    }
    output.value = chars.join('');
    copyBtn.disabled = false;
    status.textContent = 'Password generated.';
    status.classList.remove('is-error');
    updateStrength(output.value.length, sets.length);
  }

  function updateStrength(len, types) {
    const entropy = len * Math.log2(62 + (symbols.checked ? 32 : 0));
    let label = 'Weak';
    if (len >= 12 && types >= 2) label = 'Fair';
    if (len >= 16 && types >= 3) label = 'Strong';
    if (len >= 20 && types >= 4) label = 'Very strong';
    strength.textContent = 'Length ' + len + ' · ' + types + ' character type' + (types === 1 ? '' : 's') + ' · ' + label;
  }

  generateBtn.addEventListener('click', generate);
  clearBtn.addEventListener('click', function () {
    output.value = '';
    copyBtn.disabled = true;
    status.textContent = 'Choose settings and generate a password.';
    status.classList.remove('is-error');
    strength.textContent = 'No password yet.';
    generateBtn.focus();
  });
  copyBtn.addEventListener('click', function () {
    if (!output.value) { status.textContent = 'Nothing to copy.'; status.classList.add('is-error'); return; }
    HandyKit.copyText(output.value, {
      successMessage: 'Copied password.',
      fallbackMessage: 'Copy failed. The password is selected; use your browser’s Copy command.',
      onFailure: function () { output.focus(); output.select(); }
    }).then(function (result) {
      copyStatus.textContent = result.message;
      copyStatus.classList.toggle('is-success', result.ok);
      copyStatus.classList.toggle('is-error', !result.ok);
    });
  });
  lengthInput.addEventListener('input', function () { lengthValue.textContent = lengthInput.value; });
})();

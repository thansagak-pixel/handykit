(function () {
  'use strict';

  const hexInput = document.getElementById('hex-input');
  const picker = document.getElementById('color-picker');
  const convertBtn = document.getElementById('convert-btn');
  const resetBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const status = document.getElementById('status');
  const copyStatus = document.getElementById('copy-status');
  const outHex = document.getElementById('out-hex');
  const outRgb = document.getElementById('out-rgb');
  const outHsl = document.getElementById('out-hsl');

  function parseHex(value) {
    let v = value.trim();
    if (v.charAt(0) === '#') v = v.slice(1);
    if (!/^[0-9a-f]{6}$/i.test(v)) return null;
    return {
      r: parseInt(v.slice(0, 2), 16),
      g: parseInt(v.slice(2, 4), 16),
      b: parseInt(v.slice(4, 6), 16)
    };
  }

  function toHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0, s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        default: h = (r - g) / d + 4;
      }
      h *= 60;
    }
    return {
      h: Math.round(h),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  }

  function setStatus(message, type) {
    status.textContent = message;
    status.classList.toggle('is-success', type === 'success');
    status.classList.toggle('is-error', type === 'error');
  }

  function convert() {
    const color = parseHex(hexInput.value);
    if (!color) {
      outHex.textContent = '—';
      outRgb.textContent = '—';
      outHsl.textContent = '—';
      copyBtn.disabled = true;
      setStatus('Use a six-digit hex color, such as #2563eb.', 'error');
      return;
    }
    const hsl = toHsl(color.r, color.g, color.b);
    const hex = '#' + [color.r, color.g, color.b].map(function (n) { return n.toString(16).padStart(2, '0'); }).join('');
    outHex.textContent = hex.toUpperCase();
    outRgb.textContent = 'rgb(' + color.r + ', ' + color.g + ', ' + color.b + ')';
    outHsl.textContent = 'hsl(' + hsl.h + ', ' + hsl.s + '%, ' + hsl.l + '%)';
    copyBtn.disabled = false;
    setStatus('Converted.', 'success');
    picker.value = hex;
  }

  convertBtn.addEventListener('click', convert);
  resetBtn.addEventListener('click', function () {
    hexInput.value = '#2563eb';
    picker.value = '#2563eb';
    outHex.textContent = '—';
    outRgb.textContent = '—';
    outHsl.textContent = '—';
    copyBtn.disabled = true;
    setStatus('Enter a hex color and convert.', '');
    convertBtn.focus();
  });
  hexInput.addEventListener('input', function () {
    copyStatus.textContent = '';
    if (outHex.textContent === '—') return;
    outHex.textContent = '—';
    outRgb.textContent = '—';
    outHsl.textContent = '—';
    copyBtn.disabled = true;
    setStatus('Color changed. Convert again to update.', '');
  });
  picker.addEventListener('input', function () {
    hexInput.value = picker.value;
    copyStatus.textContent = '';
    outHex.textContent = '—';
    outRgb.textContent = '—';
    outHsl.textContent = '—';
    copyBtn.disabled = true;
    setStatus('Color changed. Convert again to update.', '');
  });
  copyBtn.addEventListener('click', function () {
    const text = outHex.textContent + '\n' + outRgb.textContent + '\n' + outHsl.textContent;
    HandyKit.copyText(text, {
      successMessage: 'Copied color values.',
      fallbackMessage: 'Copy failed. Use your browser’s Copy command.',
      onFailure: function () { hexInput.focus(); }
    }).then(function (result) {
      copyStatus.textContent = result.message;
      copyStatus.classList.toggle('is-success', result.ok);
      copyStatus.classList.toggle('is-error', !result.ok);
    });
  });

  convert();
})();

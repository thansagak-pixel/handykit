(function () {
  'use strict';

  const category = document.getElementById('category');
  const valueInput = document.getElementById('value');
  const fromUnit = document.getElementById('from-unit');
  const toUnit = document.getElementById('to-unit');
  const convertBtn = document.getElementById('convert-btn');
  const resetBtn = document.getElementById('clear-btn');
  const output = document.getElementById('output-text');
  const meta = document.getElementById('output-meta');
  const copyBtn = document.getElementById('copy-btn');
  const status = document.getElementById('status');
  const copyStatus = document.getElementById('copy-status');

  const UNITS = {
    length: {
      base: 'm',
      units: {
        mm: { name: 'Millimeter (mm)', factor: 0.001 },
        cm: { name: 'Centimeter (cm)', factor: 0.01 },
        m: { name: 'Meter (m)', factor: 1 },
        km: { name: 'Kilometer (km)', factor: 1000 },
        in: { name: 'Inch (in)', factor: 0.0254 },
        ft: { name: 'Foot (ft)', factor: 0.3048 },
        yd: { name: 'Yard (yd)', factor: 0.9144 },
        mi: { name: 'Mile (mi)', factor: 1609.344 }
      }
    },
    mass: {
      base: 'kg',
      units: {
        mg: { name: 'Milligram (mg)', factor: 0.000001 },
        g: { name: 'Gram (g)', factor: 0.001 },
        kg: { name: 'Kilogram (kg)', factor: 1 },
        lb: { name: 'Pound (lb)', factor: 0.45359237 },
        oz: { name: 'Ounce (oz)', factor: 0.028349523125 }
      }
    },
    volume: {
      base: 'l',
      units: {
        ml: { name: 'Milliliter (ml)', factor: 0.001 },
        l: { name: 'Liter (l)', factor: 1 },
        m3: { name: 'Cubic meter (m3)', factor: 1000 },
        ft3: { name: 'Cubic foot (ft3)', factor: 28.316846592 },
        gal: { name: 'US gallon (gal)', factor: 3.785411784 }
      }
    }
  };

  function fillUnits() {
    const data = UNITS[category.value];
    if (!data) {
      // Temperature units are handled separately.
      fromUnit.innerHTML = '<option value="c">Celsius (°C)</option><option value="f">Fahrenheit (°F)</option><option value="k">Kelvin (K)</option>';
      toUnit.innerHTML = fromUnit.innerHTML;
      fromUnit.selectedIndex = 0;
      toUnit.selectedIndex = 1;
      convertNow();
      return;
    }
    fromUnit.innerHTML = Object.keys(data.units).map(function (key) {
      return '<option value="' + key + '">' + data.units[key].name + '</option>';
    }).join('');
    toUnit.innerHTML = fromUnit.innerHTML;
    if (fromUnit.options.length > 1) {
      fromUnit.selectedIndex = 0;
      toUnit.selectedIndex = 1;
    }
  }

  function convert(value, from, to) {
    if (category.value === 'temperature') {
      let celsius;
      if (from === 'c') celsius = value;
      else if (from === 'f') celsius = (value - 32) * 5 / 9;
      else celsius = value - 273.15;
      if (to === 'c') return celsius;
      if (to === 'f') return celsius * 9 / 5 + 32;
      return celsius + 273.15;
    }
    const data = UNITS[category.value];
    const base = value * data.units[from].factor;
    return base / data.units[to].factor;
  }

  function format(value) {
    if (!Number.isFinite(value)) return '—';
    if (Math.abs(value) >= 1e12 || (value !== 0 && Math.abs(value) < 1e-9)) return value.toExponential(8);
    return String(Number(value.toPrecision(12)));
  }

  function setStatus(message, type) {
    status.textContent = message;
    status.classList.toggle('is-success', type === 'success');
    status.classList.toggle('is-error', type === 'error');
  }

  function convertNow() {
    const value = Number(valueInput.value);
    if (!Number.isFinite(value)) {
      output.value = '';
      copyBtn.disabled = true;
      setStatus('Enter a valid number.', 'error');
      meta.textContent = 'No conversion yet.';
      return;
    }
    const result = convert(value, fromUnit.value, toUnit.value);
    output.value = format(result) + ' ' + toUnit.options[toUnit.selectedIndex].textContent.split('(')[0].trim();
    copyBtn.disabled = false;
    setStatus('Converted.', 'success');
    meta.textContent = value + ' ' + fromUnit.options[fromUnit.selectedIndex].textContent.split('(')[0].trim() +
      ' = ' + format(result) + ' ' + toUnit.options[toUnit.selectedIndex].textContent.split('(')[0].trim();
  }

  category.addEventListener('change', function () {
    fillUnits();
    convertNow();
  });
  valueInput.addEventListener('input', function () {
    copyStatus.textContent = '';
    if (!output.value) return;
    convertNow();
  });
  fromUnit.addEventListener('change', convertNow);
  toUnit.addEventListener('change', convertNow);
  convertBtn.addEventListener('click', convertNow);
  resetBtn.addEventListener('click', function () {
    category.value = 'length';
    valueInput.value = '1';
    fillUnits();
    output.value = '';
    copyBtn.disabled = true;
    setStatus('Choose a category and units, then convert.', '');
    meta.textContent = 'No conversion yet.';
    convertBtn.focus();
  });
  copyBtn.addEventListener('click', function () {
    if (!output.value) { setStatus('Nothing to copy.', 'error'); return; }
    HandyKit.copyText(output.value, {
      successMessage: 'Copied conversion.',
      fallbackMessage: 'Copy failed. The result is selected; use your browser’s Copy command.',
      onFailure: function () { output.focus(); output.select(); }
    }).then(function (result) {
      copyStatus.textContent = result.message;
      copyStatus.classList.toggle('is-success', result.ok);
      copyStatus.classList.toggle('is-error', !result.ok);
    });
  });

  fillUnits();
  convertNow();
})();

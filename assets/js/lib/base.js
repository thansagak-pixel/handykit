/* HandyKit number-base engine shared by the base converter and tests. */
(function (root) {
  'use strict';

  const DIGITS = '0123456789abcdefghijklmnopqrstuvwxyz';

  function validRadix(radix) {
    return Number.isInteger(radix) && radix >= 2 && radix <= 36;
  }

  /* Parses a string in the given radix. Returns {ok, value} or {ok:false, error}. */
  function parse(value, radix) {
    if (!validRadix(radix)) return { ok: false, error: 'Radix must be between 2 and 36.' };
    let text = String(value === undefined || value === null ? '' : value).trim().toLowerCase().replace(/^[+-]?0[xbo]/, function (m) {
      return m.charAt(0) === '-' || m.charAt(0) === '+' ? m : '';
    });
    let negative = false;
    if (text.startsWith('-')) { negative = true; text = text.slice(1); }
    else if (text.startsWith('+')) { text = text.slice(1); }
    if (text === '') return { ok: false, error: 'Enter a number to convert.' };

    let result = 0;
    for (let i = 0; i < text.length; i++) {
      const digit = DIGITS.indexOf(text.charAt(i));
      if (digit === -1 || digit >= radix) {
        return { ok: false, error: 'Character "' + text.charAt(i) + '" is not valid in base ' + radix + '.' };
      }
      result = result * radix + digit;
      if (!Number.isSafeInteger(result)) {
        return { ok: false, error: 'Number is too large for exact conversion.' };
      }
    }
    return { ok: true, value: negative ? -result : result };
  }

  /* Formats an integer into the given radix. */
  function format(value, radix) {
    if (!validRadix(radix)) return '';
    if (!Number.isFinite(value)) return '';
    let n = Math.trunc(value);
    if (n === 0) return '0';
    const negative = n < 0;
    n = Math.abs(n);
    let out = '';
    while (n > 0) {
      out = DIGITS.charAt(n % radix) + out;
      n = Math.floor(n / radix);
    }
    return (negative ? '-' : '') + out;
  }

  /* Converts between bases, returning every common representation. */
  function convert(value, fromRadix) {
    const parsed = parse(value, fromRadix);
    if (!parsed.ok) return parsed;
    return {
      ok: true,
      value: parsed.value,
      binary: format(parsed.value, 2),
      octal: format(parsed.value, 8),
      decimal: format(parsed.value, 10),
      hex: format(parsed.value, 16),
      base32: format(parsed.value, 32)
    };
  }

  const api = { DIGITS: DIGITS, parse: parse, format: format, convert: convert, validRadix: validRadix };

  root.HandyKitLib = root.HandyKitLib || {};
  root.HandyKitLib.base = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

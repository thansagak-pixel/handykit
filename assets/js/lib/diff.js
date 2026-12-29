/* HandyKit line diff engine shared by the text comparison tool and tests. */
(function (root) {
  'use strict';

  function splitLines(text) {
    const value = String(text === undefined || text === null ? '' : text).replace(/\r\n?/g, '\n');
    if (value === '') return [];
    return value.split('\n');
  }

  /*
   * Computes a line diff using the longest common subsequence.
   * Returns an array of {type: 'same'|'added'|'removed', text} entries.
   */
  function diff(before, after) {
    const a = splitLines(before);
    const b = splitLines(after);
    const n = a.length;
    const m = b.length;

    // Guard against pathological memory use on very large inputs.
    if (n * m > 4000000) {
      const out = [];
      const max = Math.max(n, m);
      for (let i = 0; i < max; i++) {
        if (i < n && i < m && a[i] === b[i]) out.push({ type: 'same', text: a[i] });
        else {
          if (i < n) out.push({ type: 'removed', text: a[i] });
          if (i < m) out.push({ type: 'added', text: b[i] });
        }
      }
      return out;
    }

    const table = [];
    for (let i = 0; i <= n; i++) {
      table.push(new Array(m + 1).fill(0));
    }
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        table[i][j] = a[i] === b[j]
          ? table[i + 1][j + 1] + 1
          : Math.max(table[i + 1][j], table[i][j + 1]);
      }
    }

    const result = [];
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) {
        result.push({ type: 'same', text: a[i] });
        i += 1;
        j += 1;
      } else if (table[i + 1][j] >= table[i][j + 1]) {
        result.push({ type: 'removed', text: a[i] });
        i += 1;
      } else {
        result.push({ type: 'added', text: b[j] });
        j += 1;
      }
    }
    while (i < n) { result.push({ type: 'removed', text: a[i] }); i += 1; }
    while (j < m) { result.push({ type: 'added', text: b[j] }); j += 1; }
    return result;
  }

  function stats(entries) {
    return entries.reduce(function (acc, entry) {
      if (entry.type === 'added') acc.added += 1;
      else if (entry.type === 'removed') acc.removed += 1;
      else acc.same += 1;
      return acc;
    }, { added: 0, removed: 0, same: 0 });
  }

  /* Renders a unified-style text report that is easy to scan or copy. */
  function toUnified(entries) {
    return entries.map(function (entry) {
      if (entry.type === 'added') return '+ ' + entry.text;
      if (entry.type === 'removed') return '- ' + entry.text;
      return '  ' + entry.text;
    }).join('\n');
  }

  const api = { splitLines: splitLines, diff: diff, stats: stats, toUnified: toUnified };

  root.HandyKitLib = root.HandyKitLib || {};
  root.HandyKitLib.diff = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

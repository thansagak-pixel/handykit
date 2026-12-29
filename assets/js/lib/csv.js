/* HandyKit CSV engine (RFC 4180) shared by converter tools and tests. */
(function (root) {
  'use strict';

  /*
   * Parses CSV text into an array of rows (each row is an array of strings).
   * Handles quoted fields, commas inside quotes, escaped quotes ("") and
   * newlines inside quoted fields. CRLF and CR line endings are normalised.
   */
  function parse(text, delimiter) {
    const sep = delimiter || ',';
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;
    let i = 0;
    const src = String(text === undefined || text === null ? '' : text).replace(/\r\n?/g, '\n');

    while (i < src.length) {
      const ch = src.charAt(i);

      if (inQuotes) {
        if (ch === '"') {
          if (src.charAt(i + 1) === '"') { field += '"'; i += 2; continue; }
          inQuotes = false;
          i += 1;
          continue;
        }
        field += ch;
        i += 1;
        continue;
      }

      if (ch === '"' && field === '') { inQuotes = true; i += 1; continue; }
      if (ch === sep) { row.push(field); field = ''; i += 1; continue; }
      if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; i += 1; continue; }
      field += ch;
      i += 1;
    }

    if (field !== '' || row.length > 0 || src.endsWith(sep)) {
      row.push(field);
      rows.push(row);
    }

    // Drop a single trailing empty row produced by a final newline.
    if (rows.length > 0) {
      const last = rows[rows.length - 1];
      if (last.length === 1 && last[0] === '') rows.pop();
    }
    return rows;
  }

  /* Serialises an array of arrays back to CSV text. */
  function serialize(rows, delimiter) {
    const sep = delimiter || ',';
    return rows.map(function (row) {
      return row.map(function (cell) {
        const value = cell === null || cell === undefined ? '' : String(cell);
        if (/[",\n\r]/.test(value) || value.indexOf(sep) !== -1) {
          return '"' + value.replace(/"/g, '""') + '"';
        }
        return value;
      }).join(sep);
    }).join('\n');
  }

  /* Converts parsed rows into an array of objects keyed by the header row. */
  function toObjects(rows) {
    if (!rows.length) return [];
    const header = rows[0].map(function (h, index) {
      const trimmed = String(h).trim();
      return trimmed === '' ? 'column_' + (index + 1) : trimmed;
    });
    return rows.slice(1).map(function (row) {
      const obj = {};
      header.forEach(function (key, index) {
        obj[key] = row[index] === undefined ? '' : row[index];
      });
      return obj;
    });
  }

  /* Converts an array of objects into rows with a header line. */
  function fromObjects(objects) {
    if (!Array.isArray(objects)) throw new Error('CSV source must be a JSON array of objects.');
    if (objects.length === 0) return [];
    if (typeof objects[0] !== 'object' || objects[0] === null || Array.isArray(objects[0])) {
      throw new Error('Each array item must be a JSON object.');
    }
    const keys = [];
    objects.forEach(function (obj) {
      Object.keys(obj).forEach(function (key) {
        if (keys.indexOf(key) === -1) keys.push(key);
      });
    });
    const rows = [keys];
    objects.forEach(function (obj) {
      rows.push(keys.map(function (key) {
        const value = obj[key];
        if (value === null || value === undefined) return '';
        if (typeof value === 'object') return JSON.stringify(value);
        return String(value);
      }));
    });
    return rows;
  }

  const api = { parse: parse, serialize: serialize, toObjects: toObjects, fromObjects: fromObjects };

  root.HandyKitLib = root.HandyKitLib || {};
  root.HandyKitLib.csv = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* HandyKit statistics engine shared by calculator tools and tests. */
(function (root) {
  'use strict';

  function numbers(value) {
    if (Array.isArray(value)) {
      return value.map(Number).filter(function (n) { return Number.isFinite(n); });
    }
    return String(value || '')
      .split(/[\s,;]+/)
      .filter(Boolean)
      .map(Number)
      .filter(function (n) { return Number.isFinite(n); });
  }

  function sum(list) {
    return list.reduce(function (a, b) { return a + b; }, 0);
  }

  function average(list) {
    if (!list.length) return null;
    return sum(list) / list.length;
  }

  function median(list) {
    if (!list.length) return null;
    const sorted = list.slice().sort(function (a, b) { return a - b; });
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }

  function variance(list, sample) {
    if (list.length < (sample ? 2 : 1)) return null;
    const mean = average(list);
    const total = list.reduce(function (acc, n) { return acc + Math.pow(n - mean, 2); }, 0);
    return total / (sample ? list.length - 1 : list.length);
  }

  function standardDeviation(list, sample) {
    const v = variance(list, sample);
    return v === null ? null : Math.sqrt(v);
  }

  function summary(value) {
    const list = numbers(value);
    if (!list.length) return null;
    return {
      count: list.length,
      sum: sum(list),
      average: average(list),
      median: median(list),
      min: Math.min.apply(null, list),
      max: Math.max.apply(null, list),
      populationStdDev: standardDeviation(list, false),
      sampleStdDev: standardDeviation(list, true)
    };
  }

  function format(value, digits) {
    if (value === null || value === undefined || !Number.isFinite(value)) return '—';
    const d = digits === undefined ? 6 : digits;
    const rounded = Number(value.toFixed(d));
    return String(rounded);
  }

  const api = {
    numbers: numbers,
    sum: sum,
    average: average,
    median: median,
    variance: variance,
    standardDeviation: standardDeviation,
    summary: summary,
    format: format
  };

  root.HandyKitLib = root.HandyKitLib || {};
  root.HandyKitLib.stats = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

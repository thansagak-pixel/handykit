/* HandyKit unit conversion engine. Shared by converter tools and tests. */
(function (root) {
  'use strict';

  const TABLES = {
    length: {
      base: 'm',
      units: [
        ['mm', 'Millimeter (mm)', 0.001],
        ['cm', 'Centimeter (cm)', 0.01],
        ['m', 'Meter (m)', 1],
        ['km', 'Kilometer (km)', 1000],
        ['in', 'Inch (in)', 0.0254],
        ['ft', 'Foot (ft)', 0.3048],
        ['yd', 'Yard (yd)', 0.9144],
        ['mi', 'Mile (mi)', 1609.344],
        ['nmi', 'Nautical mile (nmi)', 1852]
      ]
    },
    weight: {
      base: 'kg',
      units: [
        ['mg', 'Milligram (mg)', 0.000001],
        ['g', 'Gram (g)', 0.001],
        ['kg', 'Kilogram (kg)', 1],
        ['t', 'Metric ton (t)', 1000],
        ['oz', 'Ounce (oz)', 0.028349523125],
        ['lb', 'Pound (lb)', 0.45359237],
        ['st', 'Stone (st)', 6.35029318],
        ['ton_us', 'US ton', 907.18474]
      ]
    },
    speed: {
      base: 'm/s',
      units: [
        ['mps', 'Meter/second (m/s)', 1],
        ['kmh', 'Kilometer/hour (km/h)', 0.2777777777777778],
        ['mph', 'Mile/hour (mph)', 0.44704],
        ['fps', 'Foot/second (ft/s)', 0.3048],
        ['knot', 'Knot (kn)', 0.5144444444444445],
        ['mach', 'Mach (at sea level)', 343]
      ]
    },
    area: {
      base: 'm2',
      units: [
        ['mm2', 'Square millimeter (mm²)', 0.000001],
        ['cm2', 'Square centimeter (cm²)', 0.0001],
        ['m2', 'Square meter (m²)', 1],
        ['ha', 'Hectare (ha)', 10000],
        ['km2', 'Square kilometer (km²)', 1000000],
        ['in2', 'Square inch (in²)', 0.00064516],
        ['ft2', 'Square foot (ft²)', 0.09290304],
        ['yd2', 'Square yard (yd²)', 0.83612736],
        ['acre', 'Acre', 4046.8564224],
        ['mi2', 'Square mile (mi²)', 2589988.110336]
      ]
    },
    volume: {
      base: 'l',
      units: [
        ['ml', 'Milliliter (ml)', 0.001],
        ['cm3', 'Cubic centimeter (cm³)', 0.001],
        ['l', 'Liter (l)', 1],
        ['m3', 'Cubic meter (m³)', 1000],
        ['in3', 'Cubic inch (in³)', 0.016387064],
        ['ft3', 'Cubic foot (ft³)', 28.316846592],
        ['floz', 'Fluid ounce (US)', 0.0295735295625],
        ['cup', 'Cup (US)', 0.2365882365],
        ['pt', 'Pint (US)', 0.473176473],
        ['qt', 'Quart (US)', 0.946352946],
        ['gal', 'Gallon (US)', 3.785411784]
      ]
    },
    data: {
      base: 'B',
      units: [
        ['bit', 'Bit (b)', 0.125],
        ['B', 'Byte (B)', 1],
        ['KB', 'Kilobyte (KB, 1000 B)', 1000],
        ['KiB', 'Kibibyte (KiB, 1024 B)', 1024],
        ['MB', 'Megabyte (MB)', 1e6],
        ['MiB', 'Mebibyte (MiB)', 1048576],
        ['GB', 'Gigabyte (GB)', 1e9],
        ['GiB', 'Gibibyte (GiB)', 1073741824],
        ['TB', 'Terabyte (TB)', 1e12],
        ['TiB', 'Tebibyte (TiB)', 1099511627776]
      ]
    }
  };

  function listUnits(kind) {
    const table = TABLES[kind];
    if (!table) return [];
    return table.units.map(function (u) {
      return { id: u[0], name: u[1], factor: u[2] };
    });
  }

  function factor(kind, unit) {
    const units = listUnits(kind);
    for (let i = 0; i < units.length; i++) {
      if (units[i].id === unit) return units[i].factor;
    }
    return null;
  }

  function convertTemperature(value, from, to) {
    let celsius;
    if (from === 'c') celsius = value;
    else if (from === 'f') celsius = (value - 32) * 5 / 9;
    else if (from === 'k') celsius = value - 273.15;
    else return null;

    if (to === 'c') return celsius;
    if (to === 'f') return celsius * 9 / 5 + 32;
    if (to === 'k') return celsius + 273.15;
    return null;
  }

  const TEMPERATURE_UNITS = [
    { id: 'c', name: 'Celsius (°C)' },
    { id: 'f', name: 'Fahrenheit (°F)' },
    { id: 'k', name: 'Kelvin (K)' }
  ];

  /* Converts a value. Returns a finite number or null when the request is invalid. */
  function convert(kind, value, from, to) {
    if (!Number.isFinite(value)) return null;
    if (kind === 'temperature') return convertTemperature(value, from, to);

    const fromFactor = factor(kind, from);
    const toFactor = factor(kind, to);
    if (fromFactor === null || toFactor === null) return null;
    const result = (value * fromFactor) / toFactor;
    return Number.isFinite(result) ? result : null;
  }

  function format(value) {
    if (!Number.isFinite(value)) return '—';
    if (value === 0) return '0';
    const abs = Math.abs(value);
    if (abs >= 1e15 || abs < 1e-9) return value.toExponential(8);
    const rounded = Number(value.toPrecision(12));
    return String(rounded);
  }

  const api = {
    TABLES: TABLES,
    TEMPERATURE_UNITS: TEMPERATURE_UNITS,
    listUnits: listUnits,
    convert: convert,
    format: format
  };

  root.HandyKitLib = root.HandyKitLib || {};
  root.HandyKitLib.units = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

(function () {
  'use strict';

  const sourceZoneSelect = document.getElementById('source-zone');
  const destinationZoneSelect = document.getElementById('destination-zone');
  const sourceDateInput = document.getElementById('source-date');
  const sourceTimeInput = document.getElementById('source-time');
  const convertButton = document.getElementById('convert-btn');
  const nowButton = document.getElementById('now-btn');
  const resultLocal = document.getElementById('result-local');
  const resultDetail = document.getElementById('result-detail');
  const resultUtc = document.getElementById('result-utc');
  const resultSourceOffset = document.getElementById('result-source-offset');
  const resultDestinationOffset = document.getElementById('result-dest-offset');
  const resultAbbreviation = document.getElementById('result-abbr');
  const copyButton = document.getElementById('copy-result');
  const copyStatus = document.getElementById('copy-status');
  const errorBox = document.getElementById('time-error');

  const fallbackZones = [
    'UTC',
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'America/Sao_Paulo',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'Europe/Moscow',
    'Asia/Dubai',
    'Asia/Kolkata',
    'Asia/Shanghai',
    'Asia/Tokyo',
    'Australia/Sydney',
    'Pacific/Auckland'
  ];

  const formatterCache = new Map();
  let lastResult = null;

  function pad2(value) {
    return String(value).padStart(2, '0');
  }

  function getZones() {
    let zones;
    try {
      if (typeof Intl.supportedValuesOf === 'function') {
        zones = Intl.supportedValuesOf('timeZone');
        if (Array.isArray(zones) && zones.length > 0) {
          if (zones.indexOf('UTC') === -1) zones.unshift('UTC');
          return zones;
        }
      }
    } catch (error) {
      // Fall through to the built-in common-zone list.
    }
    const fallback = fallbackZones.slice();
    if (fallback.indexOf('UTC') === -1) fallback.unshift('UTC');
    return fallback;
  }

  function fillSelect(select, zones, selected) {
    select.innerHTML = '';
    zones.forEach(function (zone) {
      const option = document.createElement('option');
      option.value = zone;
      option.textContent = zone;
      select.appendChild(option);
    });
    if (selected && zones.indexOf(selected) !== -1) {
      select.value = selected;
    } else {
      select.value = zones[0];
    }
  }

  function partsInZone(date, timeZone) {
    let formatter = formatterCache.get(timeZone);
    if (!formatter) {
      formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
      });
      formatterCache.set(timeZone, formatter);
    }

    const parts = formatter.formatToParts(date);
    function partValue(type) {
      const part = parts.find(function (item) {
        return item.type === type;
      });
      return part ? Number(part.value) : 0;
    }

    return {
      year: partValue('year'),
      month: partValue('month'),
      day: partValue('day'),
      hour: partValue('hour'),
      minute: partValue('minute'),
      second: partValue('second')
    };
  }

  function getOffsetMs(utcDate, timeZone) {
    const parts = partsInZone(utcDate, timeZone);
    const asUtc = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second
    );
    return asUtc - utcDate.getTime();
  }

  function zonedWallToDate(year, month, day, hour, minute, second, timeZone) {
    const wallMs = Date.UTC(year, month - 1, day, hour, minute, second);
    const candidateOffsets = new Set();

    [-86400000, 0, 86400000].forEach(function (delta) {
      candidateOffsets.add(getOffsetMs(new Date(wallMs + delta), timeZone));
    });

    const matches = [];
    candidateOffsets.forEach(function (offset) {
      const utcMs = wallMs - offset;
      const parts = partsInZone(new Date(utcMs), timeZone);
      const matchesWallTime = parts.year === year &&
        parts.month === month &&
        parts.day === day &&
        parts.hour === hour &&
        parts.minute === minute &&
        parts.second === second;

      if (matchesWallTime) {
        matches.push({ utcMs: utcMs, offset: offset });
      }
    });

    matches.sort(function (a, b) {
      return a.utcMs - b.utcMs;
    });

    const unique = [];
    matches.forEach(function (match) {
      if (!unique.some(function (existing) {
        return existing.utcMs === match.utcMs;
      })) {
        unique.push(match);
      }
    });

    if (unique.length === 0) return { error: 'nonexistent' };
    if (unique.length > 1) {
      return {
        date: new Date(unique[0].utcMs),
        offset: unique[0].offset,
        ambiguous: true
      };
    }

    return {
      date: new Date(unique[0].utcMs),
      offset: unique[0].offset
    };
  }

  function formatOffset(offsetMs) {
    const totalMinutes = Math.round(offsetMs / 60000);
    const sign = totalMinutes < 0 ? '-' : '+';
    const absolute = Math.abs(totalMinutes);
    const hours = Math.floor(absolute / 60);
    const minutes = absolute % 60;
    return 'UTC' + sign + pad2(hours) + ':' + pad2(minutes);
  }

  function formatZone(date, timeZone, options) {
    const formatterOptions = Object.assign({
      dateStyle: 'full',
      timeStyle: 'medium',
      timeZone: timeZone
    }, options || {});
    return new Intl.DateTimeFormat(undefined, formatterOptions).format(date);
  }

  function getAbbreviation(date, timeZone) {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: timeZone,
      timeZoneName: 'short'
    });
    const parts = formatter.formatToParts(date);
    const part = parts.find(function (item) {
      return item.type === 'timeZoneName';
    });
    return part ? part.value : '';
  }

  function resetResult() {
    resultLocal.textContent = 'Enter a date and time to convert.';
    resultDetail.textContent = 'Choose two time zones and a date and time.';
    resultUtc.textContent = '—';
    resultSourceOffset.textContent = '—';
    resultDestinationOffset.textContent = '—';
    resultAbbreviation.textContent = '—';
    copyButton.disabled = true;
    lastResult = null;
  }

  function showError(message) {
    errorBox.hidden = false;
    errorBox.textContent = message;
    resetResult();
  }

  function clearError() {
    errorBox.hidden = true;
    errorBox.textContent = '';
  }

  function convert() {
    clearError();

    const sourceZone = sourceZoneSelect.value;
    const destinationZone = destinationZoneSelect.value;

    if (!sourceZone || !destinationZone) {
      showError('Choose both time zones.');
      return;
    }

    if (!sourceDateInput.value || !sourceTimeInput.value) {
      showError('Choose a date and time.');
      return;
    }

    const dateParts = sourceDateInput.value.split('-').map(Number);
    const timeParts = sourceTimeInput.value.split(':').map(Number);
    const year = dateParts[0];
    const month = dateParts[1];
    const day = dateParts[2];
    const hour = timeParts[0];
    const minute = timeParts[1];

    const resolved = zonedWallToDate(year, month, day, hour, minute, 0, sourceZone);

    if (resolved.error) {
      showError('That local time does not exist because of a daylight-saving change. Choose another time.');
      return;
    }

    const destinationDate = new Date(resolved.date.getTime());
    const destinationOffset = getOffsetMs(destinationDate, destinationZone);
    const sourceText = formatZone(resolved.date, sourceZone, {
      dateStyle: 'full',
      timeStyle: 'medium'
    });
    const destinationText = formatZone(destinationDate, destinationZone, {
      dateStyle: 'full',
      timeStyle: 'medium'
    });
    const shortDestinationText = formatZone(destinationDate, destinationZone, {
      dateStyle: 'full',
      timeStyle: 'short'
    });
    const abbreviation = getAbbreviation(destinationDate, destinationZone);

    resultLocal.textContent = shortDestinationText;
    resultDetail.textContent = sourceText + ' in ' + sourceZone +
      ' is ' + destinationText + ' in ' + destinationZone + '.' +
      (resolved.ambiguous ? ' This local time occurs twice; showing the first occurrence.' : '');
    resultUtc.textContent = destinationDate.toISOString();
    resultSourceOffset.textContent = formatOffset(resolved.offset);
    resultDestinationOffset.textContent = formatOffset(destinationOffset);
    resultAbbreviation.textContent = abbreviation;
    copyButton.disabled = false;

    lastResult = {
      sourceText: sourceText,
      destinationText: destinationText,
      source: sourceZone,
      destination: destinationZone,
      sourceOffset: resolved.offset,
      destinationOffset: destinationOffset,
      abbreviation: abbreviation,
      destinationDate: destinationDate
    };
  }

  function setNow(shouldConvert) {
    const now = new Date();
    const parts = partsInZone(now, sourceZoneSelect.value);
    sourceDateInput.value = parts.year + '-' + pad2(parts.month) + '-' + pad2(parts.day);
    sourceTimeInput.value = pad2(parts.hour) + ':' + pad2(parts.minute);
    if (shouldConvert) convert();
  }

  const zones = getZones();
  const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  fillSelect(sourceZoneSelect, zones, zones.indexOf(browserZone) !== -1 ? browserZone : zones[0]);
  fillSelect(destinationZoneSelect, zones, zones.indexOf('UTC') !== -1 ? 'UTC' : zones[0]);

  setNow(false);
  convert();

  sourceZoneSelect.addEventListener('change', convert);
  destinationZoneSelect.addEventListener('change', convert);

  sourceDateInput.addEventListener('input', function () {
    clearError();
    if (sourceDateInput.value && sourceTimeInput.value) convert();
    else resetResult();
  });

  sourceTimeInput.addEventListener('input', function () {
    clearError();
    if (sourceDateInput.value && sourceTimeInput.value) convert();
    else resetResult();
  });

  convertButton.addEventListener('click', convert);
  nowButton.addEventListener('click', function () {
    clearError();
    setNow(true);
  });

  copyButton.addEventListener('click', function () {
    if (!lastResult) return;

    const text = 'Source: ' + lastResult.sourceText +
      ' (' + lastResult.source + ', ' + formatOffset(lastResult.sourceOffset) + ')\n' +
      'Converted: ' + lastResult.destinationText +
      ' (' + lastResult.destination + ', ' + formatOffset(lastResult.destinationOffset) +
      ' ' + lastResult.abbreviation + ')\n' +
      'UTC: ' + lastResult.destinationDate.toISOString();

    HandyKit.copyText(text, {
      successMessage: 'Copied result.',
      fallbackMessage: 'Copy failed. The result is selected; use your browser’s Copy command.',
      onFailure: function () {
        const resultCard = document.querySelector('.result-card');
        if (!resultCard) return;
        const range = document.createRange();
        range.selectNodeContents(resultCard);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }).then(function (result) {
      copyStatus.textContent = result.message;
      copyStatus.classList.toggle('is-success', result.ok);
      copyStatus.classList.toggle('is-error', !result.ok);
    });
  });
})();

(function () {
  'use strict';

  const input = document.getElementById('input-text');
  const output = document.getElementById('output-text');
  const removeDuplicates = document.getElementById('remove-duplicates');
  const collapseSpaces = document.getElementById('collapse-spaces');
  const removeEmpty = document.getElementById('remove-empty');
  const cleanButton = document.getElementById('clean-btn');
  const clearButton = document.getElementById('clear-btn');
  const copyButton = document.getElementById('copy-btn');
  const cleanStatus = document.getElementById('clean-status');
  const copyStatus = document.getElementById('copy-status');
  const outputMeta = document.getElementById('output-meta');

  let hasCleaned = false;

  function cleanText(value, options) {
    let text = String(value).replace(/\r\n?/g, '\n');
    let lines = text.split('\n');

    if (options.collapseSpaces) {
      lines = lines.map(function (line) {
        return line.replace(/[ \t\u00a0]+/g, ' ').trim();
      });
    }

    if (options.removeEmpty) {
      lines = lines.filter(function (line) {
        return line.trim() !== '';
      });
    }

    if (options.removeDuplicates) {
      const seen = new Set();
      lines = lines.filter(function (line) {
        const key = line.trim();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }

    return lines.join('\n');
  }

  function setStatus(element, message, type) {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle('is-success', type === 'success');
    element.classList.toggle('is-error', type === 'error');
  }

  function plural(count, singular, pluralForm) {
    return count + ' ' + (count === 1 ? singular : (pluralForm || singular + 's'));
  }

  function updateOutputMeta() {
    if (!output.value) {
      outputMeta.textContent = 'No cleaned text yet.';
      copyButton.disabled = true;
      return;
    }

    const lines = output.value.split('\n').length;
    outputMeta.textContent = plural(lines, 'line') + ' · ' + plural(output.value.length, 'character');
    copyButton.disabled = false;
  }

  function runClean() {
    const cleaned = cleanText(input.value, {
      removeDuplicates: removeDuplicates.checked,
      collapseSpaces: collapseSpaces.checked,
      removeEmpty: removeEmpty.checked
    });

    output.value = cleaned;
    hasCleaned = true;
    updateOutputMeta();

    if (!input.value.trim()) {
      setStatus(cleanStatus, 'Enter some text to clean.', '');
      return;
    }

    if (cleaned.length === 0) {
      setStatus(cleanStatus, 'The selected options removed all the text.', '');
      return;
    }

    const normalized = input.value.replace(/\r\n?/g, '\n');
    if (cleaned === normalized) {
      setStatus(cleanStatus, 'No changes needed. Your text already matches the selected options.', '');
    } else {
      setStatus(cleanStatus, 'Cleaned text is ready.', 'success');
    }
  }

  function clearAll() {
    input.value = '';
    output.value = '';
    hasCleaned = false;
    updateOutputMeta();
    setStatus(cleanStatus, 'Cleared.', '');
    setStatus(copyStatus, '', '');
    input.focus();
  }

  cleanButton.addEventListener('click', runClean);

  clearButton.addEventListener('click', clearAll);

  copyButton.addEventListener('click', function () {
    if (!output.value) {
      setStatus(copyStatus, 'Nothing to copy.', 'error');
      return;
    }

    HandyKit.copyText(output.value, {
      successMessage: 'Copied cleaned text.',
      fallbackMessage: 'Copy failed. The cleaned text is selected; use your browser’s Copy command.',
      onFailure: function () {
        output.focus();
        output.select();
        output.setSelectionRange(0, output.value.length);
      }
    }).then(function (result) {
      setStatus(copyStatus, result.message, result.ok ? 'success' : 'error');
    });
  });

  input.addEventListener('input', function () {
    if (!hasCleaned) return;
    output.value = '';
    hasCleaned = false;
    updateOutputMeta();
    setStatus(cleanStatus, 'Text changed. Clean again to update the result.', '');
    setStatus(copyStatus, '', '');
  });

  [removeDuplicates, collapseSpaces, removeEmpty].forEach(function (option) {
    option.addEventListener('change', function () {
      if (!input.value.trim()) {
        output.value = '';
        hasCleaned = false;
        updateOutputMeta();
        setStatus(cleanStatus, 'Enter some text to clean.', '');
        setStatus(copyStatus, '', '');
        return;
      }
      runClean();
    });
  });

  updateOutputMeta();
})();

(function () {
  'use strict';

  const input = document.getElementById('word-input');
  const clearButton = document.getElementById('clear-words');
  const inputStatus = document.getElementById('input-status');
  const countStatus = document.getElementById('count-status');
  const wordCount = document.getElementById('word-count');
  const charCount = document.getElementById('char-count');
  const charCountNoSpace = document.getElementById('char-count-nospace');
  const sentenceCount = document.getElementById('sentence-count');
  const paragraphCount = document.getElementById('paragraph-count');

  function countWords(text) {
    const trimmed = text.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }

  function countSentences(text) {
    if (!text.trim()) return 0;
    const parts = text.split(/(?<=[.!?])\s+/);
    return parts.filter(function (part) {
      return part.trim() !== '';
    }).length;
  }

  function countParagraphs(text) {
    if (!text.trim()) return 0;
    return text.split(/\n\s*\n/).filter(function (part) {
      return part.trim() !== '';
    }).length;
  }

  function plural(count, singular, pluralForm) {
    return count + ' ' + (count === 1 ? singular : (pluralForm || singular + 's'));
  }

  function updateCounts() {
    const text = input.value;
    const words = countWords(text);
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, '').length;
    const sentences = countSentences(text);
    const paragraphs = countParagraphs(text);

    wordCount.textContent = String(words);
    charCount.textContent = String(characters);
    charCountNoSpace.textContent = String(charactersNoSpaces);
    sentenceCount.textContent = String(sentences);
    paragraphCount.textContent = String(paragraphs);

    if (!text.trim()) {
      countStatus.textContent = 'Start typing to see counts.';
      return;
    }

    countStatus.textContent =
      plural(words, 'word') + ' · ' +
      plural(characters, 'character') + ' · ' +
      plural(sentences, 'sentence') + ' · ' +
      plural(paragraphs, 'paragraph');
  }

  function summaryText(text) {
    const words = countWords(text);
    const characters = text.length;
    const sentences = countSentences(text);
    const paragraphs = countParagraphs(text);

    return plural(words, 'word') + ' · ' +
      plural(characters, 'character') + ' · ' +
      plural(sentences, 'sentence') + ' · ' +
      plural(paragraphs, 'paragraph');
  }

  const scheduleStatus = HandyKit.debounce(function () {
    if (!input.value.trim()) {
      countStatus.textContent = 'Start typing to see counts.';
    } else {
      countStatus.textContent = summaryText(input.value);
    }
  }, 250);

  input.addEventListener('input', function () {
    updateCounts();
    scheduleStatus();
  });

  clearButton.addEventListener('click', function () {
    input.value = '';
    updateCounts();
    inputStatus.textContent = 'Text cleared. Start typing to see counts.';
    input.focus();
  });

  updateCounts();
})();

(function () {
  'use strict';

  const namesInput = document.getElementById('names-input');
  const teamCount = document.getElementById('team-count');
  const generateButton = document.getElementById('generate-btn');
  const clearButton = document.getElementById('clear-teams');
  const teamsOutput = document.getElementById('teams-output');
  const teamsEmpty = document.getElementById('teams-empty');
  const copyTeams = document.getElementById('copy-teams');
  const generateStatus = document.getElementById('generate-status');
  const copyStatus = document.getElementById('copy-status');

  let teams = [];

  function plural(count, singular, pluralForm) {
    return count + ' ' + (count === 1 ? singular : (pluralForm || singular + 's'));
  }

  function people(count) {
    return count === 1 ? '1 person' : count + ' people';
  }

  function parseNames(value) {
    return value.split(/\r?\n/).map(function (name) {
      return name.trim();
    }).filter(function (name) {
      return name !== '';
    });
  }

  function randomInt(max) {
    if (window.crypto && window.crypto.getRandomValues && max > 0) {
      const limit = Math.floor(0x100000000 / max) * max;
      const buffer = new Uint32Array(1);
      let value;
      do {
        window.crypto.getRandomValues(buffer);
        value = buffer[0];
      } while (value >= limit);
      return value % max;
    }
    return Math.floor(Math.random() * max);
  }

  function shuffle(items) {
    for (let index = items.length - 1; index > 0; index -= 1) {
      const swapIndex = randomInt(index + 1);
      const temporary = items[index];
      items[index] = items[swapIndex];
      items[swapIndex] = temporary;
    }
    return items;
  }

  function setStatus(element, message, type) {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle('is-success', type === 'success');
    element.classList.toggle('is-error', type === 'error');
  }

  function showEmptyState(message) {
    teams = [];
    teamsOutput.hidden = true;
    teamsOutput.innerHTML = '';
    teamsEmpty.hidden = false;
    teamsEmpty.textContent = message;
    copyTeams.disabled = true;
  }

  function renderTeams() {
    teamsOutput.innerHTML = '';

    teams.forEach(function (team, index) {
      const section = document.createElement('section');
      section.className = 'team';

      const heading = document.createElement('h3');
      heading.textContent = 'Team ' + (index + 1);

      const count = document.createElement('p');
      count.className = 'team-count';
      count.textContent = people(team.length);

      const list = document.createElement('ul');
      list.className = 'team-list';

      team.forEach(function (name) {
        const item = document.createElement('li');
        item.textContent = name;
        list.appendChild(item);
      });

      section.append(heading, count, list);
      teamsOutput.appendChild(section);
    });

    teamsEmpty.hidden = true;
    teamsOutput.hidden = false;
    copyTeams.disabled = false;
  }

  function invalidateResults(message) {
    showEmptyState(message || 'Generate teams to create a new result.');
    setStatus(generateStatus, message || 'Results are out of date. Generate teams again.', '');
  }

  function generateTeams() {
    const names = parseNames(namesInput.value);
    const count = Number(teamCount.value.trim());

    if (names.length === 0) {
      showEmptyState('Add at least one name.');
      setStatus(generateStatus, 'Add at least one name.', 'error');
      return;
    }

    if (!Number.isInteger(count) || count < 1 || count > 20) {
      showEmptyState('Choose a whole number of teams from 1 to 20.');
      setStatus(generateStatus, 'Choose a whole number of teams from 1 to 20.', 'error');
      return;
    }

    if (count > names.length) {
      showEmptyState('Use fewer teams or add more names.');
      setStatus(generateStatus, 'Use fewer teams or add more names.', 'error');
      return;
    }

    const shuffled = shuffle(names.slice());
    const baseSize = Math.floor(names.length / count);
    const remainder = names.length % count;
    teams = [];

    let offset = 0;
    for (let index = 0; index < count; index += 1) {
      const size = baseSize + (index < remainder ? 1 : 0);
      teams.push(shuffled.slice(offset, offset + size));
      offset += size;
    }

    renderTeams();
    setStatus(
      generateStatus,
      plural(count, 'team') + ' generated from ' + plural(names.length, 'name') + '.',
      'success'
    );
    setStatus(copyStatus, '', '');
  }

  function clearAll() {
    namesInput.value = '';
    teamCount.value = '2';
    teams = [];
    teamsOutput.hidden = true;
    teamsOutput.innerHTML = '';
    teamsEmpty.hidden = false;
    teamsEmpty.textContent = 'Generated teams will appear here.';
    copyTeams.disabled = true;
    setStatus(generateStatus, 'Cleared. Enter names to generate teams.', '');
    setStatus(copyStatus, '', '');
    namesInput.focus();
  }

  function copyTeamsResult() {
    if (teams.length === 0) {
      setStatus(copyStatus, 'Generate teams before copying.', 'error');
      return;
    }

    const text = teams.map(function (team, index) {
      return 'Team ' + (index + 1) + ' (' + team.length + ')\n' +
        team.map(function (name) {
          return '- ' + name;
        }).join('\n');
    }).join('\n\n');

    HandyKit.copyText(text, {
      successMessage: 'Copied team list.',
      fallbackMessage: 'Copy failed. The team list is selected; use your browser’s Copy command.',
      onFailure: function () {
        const range = document.createRange();
        range.selectNodeContents(teamsOutput);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }).then(function (result) {
      setStatus(copyStatus, result.message, result.ok ? 'success' : 'error');
    });
  }

  generateButton.addEventListener('click', generateTeams);
  clearButton.addEventListener('click', clearAll);
  copyTeams.addEventListener('click', copyTeamsResult);

  namesInput.addEventListener('input', function () {
    if (teams.length > 0) invalidateResults('Names changed. Generate teams to update the result.');
  });

  teamCount.addEventListener('input', function () {
    if (teams.length > 0) invalidateResults('Team count changed. Generate teams to update the result.');
  });
})();

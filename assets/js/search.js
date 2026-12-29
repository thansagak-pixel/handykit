/* HandyKit Search Engine — fast, fuzzy, synonym-aware */

(function () {
  'use strict';

  const Synonyms = {
    'compress': ['minify', 'optimize', 'reduce', 'shrink'],
    'minify': ['compress', 'optimize', 'reduce', 'shrink'],
    'optimize': ['compress', 'minify', 'reduce'],
    'encode': ['encrypt', 'convert', 'transform'],
    'decode': ['decrypt', 'convert', 'parse'],
    'convert': ['transform', 'change', 'translate'],
    'format': ['beautify', 'pretty', 'indent'],
    'beautify': ['format', 'pretty', 'indent'],
    'minify': ['compress', 'ugly'],
    'generate': ['create', 'make', 'produce'],
    'calculate': ['compute', 'calc', 'figure'],
    'count': ['tally', 'total', 'sum'],
    'resize': ['scale', 'shrink', 'enlarge'],
    'crop': ['trim', 'cut'],
    'merge': ['combine', 'join', 'concatenate'],
    'split': ['divide', 'separate', 'break'],
    'reverse': ['flip', 'invert', 'backwards'],
    'sort': ['order', 'arrange', 'organize'],
    'shuffle': ['randomize', 'mix'],
    'json': ['json', 'javascript object'],
    'csv': ['comma separated', 'spreadsheet'],
    'xml': ['extensible markup'],
    'html': ['hypertext markup'],
    'pdf': ['portable document'],
    'png': ['portable network graphics'],
    'jpg': ['jpeg', 'joint photographic'],
    'jpeg': ['jpg', 'joint photographic'],
    'webp': ['web picture'],
    'mp3': ['mpeg audio', 'audio'],
    'mp4': ['mpeg video', 'video'],
    'wav': ['waveform audio', 'audio'],
    'flac': ['free lossless', 'audio'],
    'ogg': ['ogg vorbis', 'audio'],
    'zip': ['archive', 'compressed'],
    'base64': ['b64', 'binary to text'],
    'hex': ['hexadecimal'],
    'binary': ['bin', 'bits'],
    'url': ['uri', 'link', 'web address'],
    'uuid': ['guid', 'unique id'],
    'hash': ['digest', 'checksum', 'md5', 'sha'],
    'password': ['pass', 'secret', 'credential'],
    'color': ['colour', 'hex', 'rgb'],
    'date': ['time', 'calendar', 'day'],
    'time': ['date', 'clock', 'hour'],
    'unit': ['measurement', 'convert'],
    'length': ['distance', 'meter', 'feet'],
    'weight': ['mass', 'kg', 'lbs'],
    'temperature': ['temp', 'celsius', 'fahrenheit'],
    'area': ['square', 'surface'],
    'volume': ['capacity', 'liters', 'gallons'],
    'speed': ['velocity', 'mph', 'kmh'],
    'data': ['bytes', 'storage', 'size'],
  };

  function normalize(text) {
    return text.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, ' ');
  }

  function expandQuery(query) {
    const words = normalize(query).split(' ').filter(Boolean);
    const expanded = new Set(words);
    words.forEach(function (word) {
      if (Synonyms[word]) {
        Synonyms[word].forEach(function (syn) {
          expanded.add(syn);
        });
      }
    });
    return Array.from(expanded);
  }

  function fuzzyMatch(text, query) {
    // Simple fuzzy: all query chars appear in order in text
    let ti = 0;
    for (let qi = 0; qi < query.length; qi++) {
      const idx = text.indexOf(query[qi], ti);
      if (idx === -1) return false;
      ti = idx + 1;
    }
    return true;
  }

  function scoreTool(tool, queryWords, expandedWords) {
    const name = tool.name.toLowerCase();
    const desc = tool.desc.toLowerCase();
    const cat = tool.cat.toLowerCase();
    const kws = (tool.kw || []).map(function (k) { return k.toLowerCase(); });

    let score = 0;

    // Exact name match
    if (name === queryWords.join(' ')) score += 100;
    // Name starts with query
    if (name.startsWith(queryWords.join(' '))) score += 50;
    // Name contains all query words
    if (queryWords.every(function (w) { return name.indexOf(w) !== -1; })) score += 30;
    // Description contains all query words
    if (queryWords.every(function (w) { return desc.indexOf(w) !== -1; })) score += 15;
    // Keywords contain query words
    queryWords.forEach(function (w) {
      if (kws.some(function (k) { return k.indexOf(w) !== -1; })) score += 10;
    });
    // Category match
    if (queryWords.some(function (w) { return cat.indexOf(w) !== -1; })) score += 8;

    // Expanded/synonym matches (lower weight)
    expandedWords.forEach(function (w) {
      if (w === queryWords[0]) return; // already counted
      if (name.indexOf(w) !== -1) score += 3;
      if (kws.some(function (k) { return k.indexOf(w) !== -1; })) score += 2;
    });

    return score;
  }

  function search(query) {
    if (!query || !query.trim()) return [];
    const queryWords = normalize(query).split(' ').filter(Boolean);
    const expandedWords = expandQuery(query);

    return window.HandyKitRegistry.tools
      .map(function (tool) {
        return { tool: tool, score: scoreTool(tool, queryWords, expandedWords) };
      })
      .filter(function (item) { return item.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .map(function (item) { return item.tool; })
      .slice(0, 50);
  }

  function getRecentTools() {
    try {
      const recent = JSON.parse(localStorage.getItem('handykit-recent') || '[]');
      return recent.map(function (id) {
        return window.HandyKitRegistry.getById(id);
      }).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  function addRecent(toolId) {
    try {
      let recent = JSON.parse(localStorage.getItem('handykit-recent') || '[]');
      recent = recent.filter(function (id) { return id !== toolId; });
      recent.unshift(toolId);
      recent = recent.slice(0, 20);
      localStorage.setItem('handykit-recent', JSON.stringify(recent));
    } catch (e) {
      // Storage unavailable
    }
  }

  function getFavorites() {
    try {
      const favs = JSON.parse(localStorage.getItem('handykit-favorites') || '[]');
      return favs.map(function (id) {
        return window.HandyKitRegistry.getById(id);
      }).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  function toggleFavorite(toolId) {
    try {
      let favs = JSON.parse(localStorage.getItem('handykit-favorites') || '[]');
      const idx = favs.indexOf(toolId);
      if (idx === -1) {
        favs.unshift(toolId);
      } else {
        favs.splice(idx, 1);
      }
      localStorage.setItem('handykit-favorites', JSON.stringify(favs));
      return idx === -1;
    } catch (e) {
      return false;
    }
  }

  function isFavorite(toolId) {
    try {
      const favs = JSON.parse(localStorage.getItem('handykit-favorites') || '[]');
      return favs.indexOf(toolId) !== -1;
    } catch (e) {
      return false;
    }
  }

  window.HandyKitSearch = {
    search: search,
    getRecentTools: getRecentTools,
    addRecent: addRecent,
    getFavorites: getFavorites,
    toggleFavorite: toggleFavorite,
    isFavorite: isFavorite,
    normalize: normalize,
  };
})();

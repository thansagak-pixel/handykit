/* HandyKit Tool Registry — only includes tools with working pages. */

window.HandyKitRegistry = {
  categories: [
    { id: 'text', name: 'Text', icon: 'text', description: 'Text cleaning, counting, formatting, and analysis' },
    { id: 'developer', name: 'Developer', icon: 'code', description: 'Encoding, formatting, validation, and developer utilities' },
    { id: 'calculators', name: 'Calculators', icon: 'calc', description: 'Math, finance, health, and unit calculators' },
    { id: 'converters', name: 'Converters', icon: 'convert', description: 'Unit, format, and data converters' },
    { id: 'generators', name: 'Generators', icon: 'gen', description: 'Random, UUID, password, and data generators' },
    { id: 'color', name: 'Color', icon: 'color', description: 'Color pickers, converters, and palettes' },
    { id: 'security', name: 'Security', icon: 'shield', description: 'Hashing, encryption, and security utilities' },
    { id: 'date', name: 'Date & Time', icon: 'clock', description: 'Date, time, and timezone tools' },
    { id: 'image', name: 'Image', icon: 'image', description: 'Image conversion, resizing, and optimization' }
  ],

  tools: [
    { id: 'text-cleaner', name: 'Text Cleaner', desc: 'Remove duplicate lines, extra spaces, and blank lines.', cat: 'text', url: 'tools/text-cleaner/', kw: ['clean', 'text', 'lines', 'spaces', 'duplicate'], icon: 'text' },
    { id: 'word-counter', name: 'Word Counter', desc: 'Live word, character, sentence, and paragraph counts.', cat: 'text', url: 'tools/word-counter/', kw: ['count', 'words', 'characters', 'sentences', 'text'], icon: 'text' },
    { id: 'case-converter', name: 'Case Converter', desc: 'Convert text to uppercase, lowercase, title case, or sentence case.', cat: 'text', url: 'tools/case-converter/', kw: ['case', 'uppercase', 'lowercase', 'title', 'capitalization', 'text'], icon: 'text' },
    { id: 'text-reverser', name: 'Text Reverser', desc: 'Reverse text, each line, or the order of words.', cat: 'text', url: 'tools/text-reverser/', kw: ['reverse', 'flip', 'backwards', 'words', 'lines', 'text'], icon: 'text' },
    { id: 'slug-generator', name: 'Slug Generator', desc: 'Create a clean, URL-friendly slug from a title or phrase.', cat: 'text', url: 'tools/slug-generator/', kw: ['slug', 'url', 'uri', 'title', 'permalink', 'text'], icon: 'text' },
    { id: 'percentage-calculator', name: 'Percentage Calculator', desc: 'Calculate percentages, discounts, and increases or decreases.', cat: 'calculators', url: 'tools/percentage-calculator/', kw: ['percent', 'percentage', 'discount', 'increase', 'decrease', 'math'], icon: 'calc' },
    { id: 'random-team-generator', name: 'Random Team Generator', desc: 'Split names into randomly generated, balanced teams.', cat: 'generators', url: 'tools/random-team-generator/', kw: ['random', 'team', 'teams', 'names', 'shuffle', 'split'], icon: 'gen' },
    { id: 'uuid-generator', name: 'UUID Generator', desc: 'Generate random version-4 UUIDs for records and tests.', cat: 'generators', url: 'tools/uuid-generator/', kw: ['uuid', 'guid', 'unique id', 'random', 'identifier'], icon: 'gen' },
    { id: 'password-generator', name: 'Password Generator', desc: 'Generate a random password with the character types you choose.', cat: 'security', url: 'tools/password-generator/', kw: ['password', 'passcode', 'random', 'secure', 'strong'], icon: 'shield' },
    { id: 'json-formatter', name: 'JSON Formatter', desc: 'Beautify, minify, and validate JSON data.', cat: 'developer', url: 'tools/json-formatter/', kw: ['json', 'format', 'beautify', 'minify', 'validate', 'data'], icon: 'code' },
    { id: 'base64', name: 'Base64 Encoder & Decoder', desc: 'Encode text to Base64 or decode Base64 to text.', cat: 'developer', url: 'tools/base64/', kw: ['base64', 'encode', 'decode', 'b64', 'binary'], icon: 'code' },
    { id: 'url-encoder', name: 'URL Encoder & Decoder', desc: 'Encode or decode URL components for links and query strings.', cat: 'developer', url: 'tools/url-encoder/', kw: ['url', 'encode', 'decode', 'uri', 'percent', 'query'], icon: 'code' },
    { id: 'html-escape', name: 'HTML Entity Encoder & Decoder', desc: 'Encode or decode HTML entities.', cat: 'developer', url: 'tools/html-escape/', kw: ['html', 'entity', 'escape', 'encode', 'decode'], icon: 'code' },
    { id: 'rot13', name: 'ROT13 Cipher', desc: 'Encode or decode text with ROT13.', cat: 'developer', url: 'tools/rot13/', kw: ['rot13', 'cipher', 'encode', 'decode', 'caesar'], icon: 'code' },
    { id: 'lorem-ipsum', name: 'Lorem Ipsum Generator', desc: 'Generate placeholder Lorem Ipsum text.', cat: 'text', url: 'tools/lorem-ipsum/', kw: ['lorem', 'ipsum', 'placeholder', 'dummy', 'text'], icon: 'text' },
    { id: 'random-number', name: 'Random Number Generator', desc: 'Generate random numbers in a range.', cat: 'generators', url: 'tools/random-number/', kw: ['random', 'number', 'generator', 'range'], icon: 'gen' },
    { id: 'morse-encoder', name: 'Morse Code Encoder', desc: 'Encode text to Morse code.', cat: 'text', url: 'tools/morse-encoder/', kw: ['morse', 'encode', 'code', 'telegraph'], icon: 'text' },
    { id: 'json-validator', name: 'JSON Validator', desc: 'Validate JSON syntax and report the first error.', cat: 'developer', url: 'tools/json-validator/', kw: ['json', 'validate', 'syntax', 'error'], icon: 'code' },
    { id: 'json-yaml', name: 'JSON to YAML Converter', desc: 'Convert simple JSON objects to YAML.', cat: 'developer', url: 'tools/json-yaml/', kw: ['json', 'yaml', 'convert', 'data'], icon: 'code' },
    { id: 'html-formatter', name: 'HTML Formatter', desc: 'Format HTML with indentation.', cat: 'developer', url: 'tools/html-formatter/', kw: ['html', 'format', 'beautify', 'indent'], icon: 'code' },
    { id: 'css-formatter', name: 'CSS Formatter', desc: 'Format CSS with indentation.', cat: 'developer', url: 'tools/css-formatter/', kw: ['css', 'format', 'beautify', 'indent'], icon: 'code' },
    { id: 'js-formatter', name: 'JavaScript Formatter', desc: 'Format JavaScript with basic indentation.', cat: 'developer', url: 'tools/js-formatter/', kw: ['javascript', 'js', 'format', 'beautify'], icon: 'code' },
    { id: 'regex-tester', name: 'Regex Tester', desc: 'Test a regular expression against text.', cat: 'developer', url: 'tools/regex-tester/', kw: ['regex', 'regexp', 'test', 'match', 'pattern'], icon: 'code' },
    { id: 'timestamp-converter', name: 'Timestamp Converter', desc: 'Convert Unix timestamps to dates and back.', cat: 'developer', url: 'tools/timestamp-converter/', kw: ['timestamp', 'unix', 'date', 'time', 'convert'], icon: 'code' },
    { id: 'word-frequency', name: 'Word Frequency Counter', desc: 'Count how often each word appears.', cat: 'text', url: 'tools/word-frequency/', kw: ['word', 'frequency', 'count', 'text'], icon: 'text' },
    { id: 'char-frequency', name: 'Character Frequency Counter', desc: 'Count how often each character appears.', cat: 'text', url: 'tools/char-frequency/', kw: ['character', 'frequency', 'count', 'text'], icon: 'text' },
    { id: 'text-sorter', name: 'Text Sorter', desc: 'Sort lines alphabetically or numerically.', cat: 'text', url: 'tools/text-sorter/', kw: ['sort', 'lines', 'alphabetical', 'order', 'text'], icon: 'text' },
    { id: 'duplicate-line-remover', name: 'Duplicate Line Remover', desc: 'Remove duplicate lines from text.', cat: 'text', url: 'tools/duplicate-line-remover/', kw: ['duplicate', 'line', 'remove', 'unique', 'text'], icon: 'text' },
    { id: 'find-replace', name: 'Find and Replace', desc: 'Find and replace text with optional case sensitivity.', cat: 'text', url: 'tools/find-replace/', kw: ['find', 'replace', 'search', 'text'], icon: 'text' },
    { id: 'line-numbering', name: 'Line Numbering', desc: 'Add line numbers to text.', cat: 'text', url: 'tools/line-numbering/', kw: ['line', 'number', 'prefix', 'text'], icon: 'text' },
    { id: 'percentage-change', name: 'Percentage Change Calculator', desc: 'Calculate percentage change between two values.', cat: 'calculators', url: 'tools/percentage-change/', kw: ['percentage', 'change', 'increase', 'decrease'], icon: 'calc' },
    { id: 'date-difference', name: 'Date Difference Calculator', desc: 'Calculate the difference between two dates.', cat: 'calculators', url: 'tools/date-difference/', kw: ['date', 'difference', 'days', 'between'], icon: 'calc' },
    { id: 'average-calculator', name: 'Average Calculator', desc: 'Work out the mean of a list of numbers, with the totals behind it.', cat: 'calculators', url: 'tools/average-calculator/', kw: ['average', 'mean', 'math', 'numbers', 'statistics'], icon: 'calc' },
    { id: 'median-calculator', name: 'Median Calculator', desc: 'Find the middle value of a data set, with the sorted order shown.', cat: 'calculators', url: 'tools/median-calculator/', kw: ['median', 'middle', 'math', 'numbers', 'statistics'], icon: 'calc' },
    { id: 'standard-deviation', name: 'Standard Deviation Calculator', desc: 'Calculate population and sample standard deviation, variance, and the mean.', cat: 'calculators', url: 'tools/standard-deviation/', kw: ['standard deviation', 'variance', 'statistics', 'spread', 'math'], icon: 'calc' },
    { id: 'discount-calculator', name: 'Discount Calculator', desc: 'Work out the sale price and the money saved from a percentage discount.', cat: 'calculators', url: 'tools/discount-calculator/', kw: ['discount', 'sale', 'price', 'percent', 'savings'], icon: 'calc' },
    { id: 'tax-calculator', name: 'Tax Calculator', desc: 'Add tax to an amount, or take tax back out of a tax-inclusive amount.', cat: 'calculators', url: 'tools/tax-calculator/', kw: ['tax', 'vat', 'gst', 'sales tax', 'calculator'], icon: 'calc' },
    { id: 'tip-calculator', name: 'Tip Calculator', desc: 'Split a bill with a tip, including the amount each person pays.', cat: 'calculators', url: 'tools/tip-calculator/', kw: ['tip', 'bill', 'split', 'gratuity', 'restaurant'], icon: 'calc' },
    { id: 'length-converter', name: 'Length Converter', desc: 'Convert millimeters, centimeters, meters, kilometers, inches, feet, yards, and miles.', cat: 'converters', url: 'tools/length-converter/', kw: ['length', 'distance', 'meter', 'inch', 'feet', 'mile', 'km'], icon: 'convert' },
    { id: 'weight-converter', name: 'Weight Converter', desc: 'Convert milligrams, grams, kilograms, tonnes, ounces, pounds, stones, and US tons.', cat: 'converters', url: 'tools/weight-converter/', kw: ['weight', 'mass', 'kg', 'pound', 'ounce', 'gram', 'ton'], icon: 'convert' },
    { id: 'temperature-converter', name: 'Temperature Converter', desc: 'Convert between Celsius, Fahrenheit, and Kelvin with correct offset formulas.', cat: 'converters', url: 'tools/temperature-converter/', kw: ['temperature', 'celsius', 'fahrenheit', 'kelvin', 'degrees'], icon: 'convert' },
    { id: 'speed-converter', name: 'Speed Converter', desc: 'Convert meters per second, kilometers per hour, miles per hour, knots, and Mach.', cat: 'converters', url: 'tools/speed-converter/', kw: ['speed', 'velocity', 'kmh', 'mph', 'knot', 'mach'], icon: 'convert' },
    { id: 'area-converter', name: 'Area Converter', desc: 'Convert square millimeters, square meters, hectares, acres, and square feet.', cat: 'converters', url: 'tools/area-converter/', kw: ['area', 'acre', 'hectare', 'square meter', 'square feet'], icon: 'convert' },
    { id: 'volume-converter', name: 'Volume Converter', desc: 'Convert milliliters, liters, cubic meters, US gallons, pints, quarts, and cups.', cat: 'converters', url: 'tools/volume-converter/', kw: ['volume', 'litre', 'gallon', 'pint', 'quart', 'cubic'], icon: 'convert' },
    { id: 'data-storage-converter', name: 'Data Storage Converter', desc: 'Convert bits, bytes, and decimal or binary kilobytes, megabytes, gigabytes, and terabytes.', cat: 'converters', url: 'tools/data-storage-converter/', kw: ['data', 'storage', 'byte', 'bit', 'megabyte', 'gigabyte', 'kibibyte'], icon: 'convert' },
    { id: 'color-converter', name: 'Color Converter', desc: 'Convert a hex color to RGB and HSL values.', cat: 'color', url: 'tools/color-converter/', kw: ['color', 'hex', 'rgb', 'hsl', 'picker'], icon: 'color' },
    { id: 'unit-converter', name: 'Unit Converter', desc: 'Convert length, weight, volume, and temperature between units.', cat: 'converters', url: 'tools/unit-converter/', kw: ['unit', 'convert', 'length', 'weight', 'volume', 'temperature', 'measure'], icon: 'convert' },
    { id: 'time-zone-converter', name: 'Time Zone Converter', desc: 'Convert dates and times between IANA time zones with DST handling.', cat: 'date', url: 'tools/time-zone-converter/', kw: ['time', 'timezone', 'tz', 'date', 'convert', 'dst'], icon: 'clock' },
    { id: 'media-converter', name: 'Media Converter', desc: 'Convert images between PNG, JPEG, and WebP locally in your browser.', cat: 'image', url: 'convert/', kw: ['image', 'media', 'convert', 'png', 'jpg', 'jpeg', 'webp', 'resize', 'file'], icon: 'image' },
    { id: 'pomodoro-timer', name: 'Pomodoro Timer', desc: 'Configurable work/break timer with start, pause, resume, reset.', cat: 'date', url: 'tools/pomodoro-timer/', kw: ['pomodoro', 'timer', 'productivity', 'work', 'break'], icon: 'clock' },
    { id: 'stopwatch', name: 'Stopwatch', desc: 'Stopwatch with lap recording and monotonic timing.', cat: 'date', url: 'tools/stopwatch/', kw: ['stopwatch', 'lap', 'time', 'elapsed'], icon: 'clock' },
    { id: 'countdown-timer', name: 'Countdown Timer', desc: 'User-defined countdown with start, pause, resume, reset.', cat: 'date', url: 'tools/countdown-timer/', kw: ['countdown', 'timer', 'duration'], icon: 'clock' },
    { id: 'checklist', name: 'Checklist', desc: 'Add, edit, complete, delete checklist items with local persistence.', cat: 'text', url: 'tools/checklist/', kw: ['checklist', 'tasks', 'todo', 'list'], icon: 'text' },
    { id: 'notes-pad', name: 'Notes Pad', desc: 'Create and edit notes stored locally in your browser.', cat: 'text', url: 'tools/notes-pad/', kw: ['notes', 'pad', 'text', 'local'], icon: 'text' },
    { id: 'reading-time-calculator', name: 'Reading Time Calculator', desc: 'Estimate reading time from word count and reading speed.', cat: 'text', url: 'tools/reading-time-calculator/', kw: ['reading', 'time', 'words', 'wpm'], icon: 'text' },
    { id: 'text-comparison', name: 'Text Comparison', desc: 'Compare two texts and highlight additions/removals.', cat: 'text', url: 'tools/text-comparison/', kw: ['diff', 'compare', 'text', 'changes'], icon: 'text' },
    { id: 'number-base-converter', name: 'Number Base Converter', desc: 'Convert between binary, octal, decimal, and hexadecimal.', cat: 'developer', url: 'tools/number-base-converter/', kw: ['base', 'binary', 'octal', 'hex', 'decimal'], icon: 'code' },
    { id: 'csv-to-json', name: 'CSV to JSON', desc: 'Convert CSV (quoted fields, newlines) to JSON.', cat: 'developer', url: 'tools/csv-to-json/', kw: ['csv', 'json', 'convert', 'parse'], icon: 'code' },
    { id: 'json-to-csv', name: 'JSON to CSV', desc: 'Convert arrays of objects to CSV.', cat: 'developer', url: 'tools/json-to-csv/', kw: ['json', 'csv', 'convert'], icon: 'code' },
    { id: 'url-parser', name: 'URL Parser', desc: 'Parse URL components: protocol, host, port, path, query, hash.', cat: 'developer', url: 'tools/url-parser/', kw: ['url', 'parse', 'query', 'hostname'], icon: 'code' }
  ],

  search: function (query) {
    if (!query || !query.trim()) return this.tools;
    const q = query.toLowerCase().trim();
    const words = q.split(/\s+/);
    return this.tools.filter(function (tool) {
      const haystack = (tool.name + ' ' + tool.desc + ' ' + tool.cat + ' ' + (tool.kw || []).join(' ')).toLowerCase();
      return words.every(function (word) {
        return haystack.indexOf(word) !== -1;
      });
    }).sort(function (a, b) {
      const aName = a.name.toLowerCase().indexOf(q) !== -1 ? 0 : 1;
      const bName = b.name.toLowerCase().indexOf(q) !== -1 ? 0 : 1;
      if (aName !== bName) return aName - bName;
      return a.name.localeCompare(b.name);
    });
  },

  getByCategory: function (cat) {
    return this.tools.filter(function (t) { return t.cat === cat; });
  },

  getById: function (id) {
    return this.tools.find(function (t) { return t.id === id; });
  },

  getCategories: function () {
    return this.categories;
  }
};

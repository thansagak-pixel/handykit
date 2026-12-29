(function () {
  'use strict';

  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('file-input');
  const formatSelect = document.getElementById('output-format');
  const qualityInput = document.getElementById('quality');
  const qualityValue = document.getElementById('quality-value');
  const maxWidthInput = document.getElementById('max-width');
  const convertAllBtn = document.getElementById('convert-all-btn');
  const clearAllBtn = document.getElementById('clear-all-btn');
  const fileList = document.getElementById('file-list');
  const progressWrap = document.getElementById('convert-progress');
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');
  const resultsPanel = document.getElementById('results-panel');
  const resultsList = document.getElementById('results-list');
  const downloadAllBtn = document.getElementById('download-all-btn');

  let files = [];

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function updateQualityLabel() {
    qualityValue.textContent = Math.round(Number(qualityInput.value) * 100) + '%';
  }

  function renderFileList() {
    fileList.innerHTML = '';
    if (files.length === 0) {
      fileList.innerHTML = '<div class="empty-state">No files selected. Drop images above or click to select.</div>';
      convertAllBtn.disabled = true;
      clearAllBtn.disabled = true;
      return;
    }
    convertAllBtn.disabled = false;
    clearAllBtn.disabled = false;
    files.forEach(function (f, i) {
      const row = document.createElement('div');
      row.className = 'file-row';
      row.innerHTML = '<span class="file-name">' + f.file.name + '</span>' +
        '<span class="file-meta">' + formatBytes(f.file.size) + '</span>' +
        '<span class="file-status" id="status-' + i + '">Ready</span>';
      fileList.appendChild(row);
    });
  }

  function addFiles(fileListInput) {
    Array.from(fileListInput).forEach(function (file) {
      if (!file.type.startsWith('image/')) return;
      files.push({ file: file, result: null });
    });
    renderFileList();
  }

  dropZone.addEventListener('click', function () { fileInput.click(); });
  dropZone.addEventListener('dragover', function (e) { e.preventDefault(); dropZone.classList.add('dragover'); });
  dropZone.addEventListener('dragleave', function () { dropZone.classList.remove('dragover'); });
  dropZone.addEventListener('drop', function (e) {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files) addFiles(e.dataTransfer.files);
  });
  fileInput.addEventListener('change', function () { if (fileInput.files) addFiles(fileInput.files); fileInput.value = ''; });

  qualityInput.addEventListener('input', updateQualityLabel);
  updateQualityLabel();

  clearAllBtn.addEventListener('click', function () {
    files = [];
    resultsPanel.style.display = 'none';
    resultsList.innerHTML = '';
    renderFileList();
  });

  function loadImage(file) {
    return new Promise(function (resolve, reject) {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = function () { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('Could not load image')); };
      img.src = url;
    });
  }

  function convertOne(item, index, format, quality, maxWidth) {
    return loadImage(item.file).then(function (img) {
      let width = img.naturalWidth;
      let height = img.naturalHeight;
      if (maxWidth > 0 && width > maxWidth) {
        height = Math.round(height * (maxWidth / width));
        width = maxWidth;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(img, 0, 0, width, height);

      return new Promise(function (resolve, reject) {
        canvas.toBlob(function (blob) {
          if (!blob) { reject(new Error('Conversion failed')); return; }
          const ext = format === 'image/png' ? 'png' : (format === 'image/jpeg' ? 'jpg' : 'webp');
          const baseName = item.file.name.replace(/\.[^.]+$/, '');
          const newName = baseName + '.' + ext;
          item.result = { blob: blob, name: newName };
          resolve(item.result);
        }, format, format === 'image/png' ? undefined : quality);
      });
    });
  }

  convertAllBtn.addEventListener('click', function () {
    const format = formatSelect.value;
    const quality = Number(qualityInput.value);
    const maxWidth = Number(maxWidthInput.value) || 0;
    let done = 0;
    progressWrap.style.display = 'block';
    progressFill.style.width = '0%';
    progressText.textContent = 'Converting 0 of ' + files.length + '…';

    const promises = files.map(function (item, i) {
      const statusEl = document.getElementById('status-' + i);
      if (statusEl) statusEl.textContent = 'Converting…';
      return convertOne(item, i, format, quality, maxWidth).then(function () {
        done++;
        progressFill.style.width = Math.round((done / files.length) * 100) + '%';
        progressText.textContent = 'Converting ' + done + ' of ' + files.length + '…';
        if (statusEl) statusEl.textContent = 'Done';
      }).catch(function (err) {
        done++;
        if (statusEl) statusEl.textContent = 'Failed';
        console.error(err);
      });
    });

    Promise.all(promises).then(function () {
      progressText.textContent = 'Finished ' + files.length + ' file(s).';
      renderResults();
    });
  });

  function renderResults() {
    resultsList.innerHTML = '';
    let hasResults = false;
    files.forEach(function (item) {
      if (!item.result) return;
      hasResults = true;
      const row = document.createElement('div');
      row.className = 'file-row';
      const url = URL.createObjectURL(item.result.blob);
      row.innerHTML = '<span class="file-name">' + item.result.name + '</span>' +
        '<span class="file-meta">' + formatBytes(item.result.blob.size) + '</span>' +
        '<a class="btn btn-primary btn-sm" href="' + url + '" download="' + item.result.name + '">Download</a>';
      resultsList.appendChild(row);
    });
    resultsPanel.style.display = hasResults ? 'block' : 'none';
  }

  downloadAllBtn.addEventListener('click', function () {
    files.forEach(function (item) {
      if (!item.result) return;
      const url = URL.createObjectURL(item.result.blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = item.result.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  });
})();

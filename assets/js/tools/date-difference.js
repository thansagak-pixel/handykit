(function () {
  'use strict';
  const input = document.getElementById('input-text');
  const param1 = document.getElementById('param1');
  const output = document.getElementById('output-text');
  const runBtn = document.getElementById('run-btn');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  const status = document.getElementById('status');
  const copyStatus = document.getElementById('copy-status');
  const meta = document.getElementById('output-meta');
  function setStatus(message, type) { status.textContent = message; status.classList.toggle('is-success', type === 'success'); status.classList.toggle('is-error', type === 'error'); }
  function updateMeta() { if (!output.value) { meta.textContent = 'No result yet.'; return; } meta.textContent = output.value.length + ' characters'; }
    function run() {
    const d1 = new Date(input.value.trim());
    const d2 = new Date(param1.value.trim());
    if (isNaN(d1.getTime()) || isNaN(d2.getTime())) { output.value=''; copyBtn.disabled=true; setStatus('Enter two dates (YYYY-MM-DD in input and option).','error'); updateMeta(); return; }
    const diff = Math.abs(d2 - d1);
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000)/3600000);
    const mins = Math.floor((diff % 3600000)/60000);
    output.value = days + ' days, ' + hours + ' hours, ' + mins + ' minutes\nTotal hours: ' + (diff/3600000).toFixed(2) + '\nTotal minutes: ' + (diff/60000).toFixed(0);
    copyBtn.disabled = false;
    setStatus('Calculated.','success');
    updateMeta();
  }
  runBtn.addEventListener('click', run);
  clearBtn.addEventListener('click', function () { input.value=''; if(param1) param1.value=''; output.value=''; copyBtn.disabled=true; setStatus('Enter input and run.',''); updateMeta(); input.focus(); });
  copyBtn.addEventListener('click', function () { if (!output.value) { setStatus('Nothing to copy.','error'); return; } HandyKit.copyText(output.value, { successMessage:'Copied result.', fallbackMessage:'Copy failed. The result is selected; use your browser’s Copy command.', onFailure:function(){output.focus();output.select();} }).then(function(result){ copyStatus.textContent=result.message; copyStatus.classList.toggle('is-success',result.ok); copyStatus.classList.toggle('is-error',!result.ok); }); });
  input.addEventListener('input', function () { copyStatus.textContent=''; if(!output.value) return; output.value=''; copyBtn.disabled=true; setStatus('Input changed. Run again to update.',''); updateMeta(); });
  updateMeta();
})();

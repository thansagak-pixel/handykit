(function(){'use strict';
const el_status=document.getElementById('status');
const el_copyBtn=document.getElementById('copy-btn');
const el_copyStatus=document.getElementById('copy-status');
const el_note=document.getElementById('note');
function setStatus(m,t){el_status.textContent=m;el_status.classList.toggle('is-success',t==='success');el_status.classList.toggle('is-error',t==='error');}
try{el_note.value=localStorage.getItem('handykit-notes')||'';}catch(e){}
document.getElementById('save-btn').addEventListener('click',function(){try{localStorage.setItem('handykit-notes',el_note.value);setStatus('Saved locally.','success');}catch(e){setStatus('Storage unavailable.','error');}});
document.getElementById('clear-btn').addEventListener('click',function(){el_note.value='';try{localStorage.removeItem('handykit-notes');}catch(e){}setStatus('Cleared.','success');});
el_copyBtn.addEventListener('click',function(){const t=el_note.value;if(!t){setStatus('Nothing to copy.','error');return;}HandyKit.copyText(t,{successMessage:'Copied.',fallbackMessage:'Copy failed.'}).then(function(r){el_copyStatus.textContent=r.message;});});
if(typeof init==='function')init();
})();

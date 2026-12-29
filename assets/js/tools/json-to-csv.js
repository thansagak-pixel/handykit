(function(){'use strict';
const el_status=document.getElementById('status');
const el_copyBtn=document.getElementById('copy-btn');
const el_copyStatus=document.getElementById('copy-status');
const el_outputText=document.getElementById('output-text');
const el_outputMeta=document.getElementById('output-meta');
const el_input=document.getElementById('input');
function setStatus(m,t){el_status.textContent=m;el_status.classList.toggle('is-success',t==='success');el_status.classList.toggle('is-error',t==='error');}
function clearOutput(){el_outputText.value='';el_copyBtn.disabled=true;el_outputMeta.textContent='No result yet.';el_copyStatus.textContent='';}
function showText(t){el_outputText.value=t;el_copyBtn.disabled=t==='';el_outputMeta.textContent=t?t.length+' characters':'No result yet.';}
function esc(v){const s=String(v===null||v===undefined?'':v);if(/[",\n\r]/.test(s))return '"'+s.replace(/"/g,'""')+'"';return s;}
function run(){clearOutput();let data;try{data=JSON.parse(el_input.value);}catch(e){setStatus('Invalid JSON: '+e.message,'error');return;}if(!Array.isArray(data)||data.length===0||typeof data[0]!=='object'||data[0]===null){setStatus('Expected a non-empty array of objects.','error');return;}const keys=Object.keys(data[0]);const lines=[keys.map(esc).join(',')];data.forEach(function(o){lines.push(keys.map(function(k){const v=o[k];return esc(typeof v==='object'&&v!==null?JSON.stringify(v):v);}).join(','));});showText(lines.join('\n'));setStatus('Converted.','success');}
document.getElementById('run-btn').addEventListener('click',run);
document.getElementById('clear-btn').addEventListener('click',function(){el_input.value='';clearOutput();setStatus('Enter JSON input.','');});
el_copyBtn.addEventListener('click',function(){const t=el_outputText.value;if(!t){setStatus('Nothing to copy.','error');return;}HandyKit.copyText(t,{successMessage:'Copied.',fallbackMessage:'Copy failed.'}).then(function(r){el_copyStatus.textContent=r.message;});});
if(typeof init==='function')init();
})();

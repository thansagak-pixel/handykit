(function(){'use strict';
const el_status=document.getElementById('status');
const el_copyBtn=document.getElementById('copy-btn');
const el_copyStatus=document.getElementById('copy-status');
const el_outputText=document.getElementById('output-text');
const el_outputMeta=document.getElementById('output-meta');
const el_resultGrid=document.getElementById('result-grid');
const el_url=document.getElementById('url');
function setStatus(m,t){el_status.textContent=m;el_status.classList.toggle('is-success',t==='success');el_status.classList.toggle('is-error',t==='error');}
function clearOutput(){el_resultGrid.innerHTML='';el_outputText.value='';el_copyBtn.disabled=true;el_outputMeta.textContent='No result yet.';el_copyStatus.textContent='';}
function showStats(items){el_resultGrid.innerHTML='';items.forEach(function(i){const c=document.createElement('div');c.className='stat-card';const l=document.createElement('div');l.className='stat-label';l.textContent=i.label;const v=document.createElement('div');v.className='stat-value';v.textContent=i.value;c.appendChild(l);c.appendChild(v);el_resultGrid.appendChild(c);});}
function showText(t){el_outputText.value=t;el_copyBtn.disabled=t==='';el_outputMeta.textContent=t?t.length+' characters':'No result yet.';}
function run(){clearOutput();const raw=el_url.value.trim();if(!raw){setStatus('Enter a URL.','error');return;}let u;try{u=new URL(raw);}catch(e){setStatus('Invalid URL.','error');return;}const params={};u.searchParams.forEach(function(v,k){params[k]=v;});const items=[{label:'Protocol',value:u.protocol},{label:'Hostname',value:u.hostname},{label:'Port',value:u.port||'(default)'},{label:'Pathname',value:u.pathname},{label:'Hash',value:u.hash||'(none)'}];showStats(items);const out=JSON.stringify({protocol:u.protocol,hostname:u.hostname,port:u.port,pathname:u.pathname,search:u.search,hash:u.hash,searchParams:params},null,2);showText(out);setStatus('Parsed.','success');}
document.getElementById('run-btn').addEventListener('click',run);
document.getElementById('clear-btn').addEventListener('click',function(){el_url.value='';clearOutput();setStatus('Enter a URL.','');});
el_copyBtn.addEventListener('click',function(){const t=el_outputText.value;if(!t){setStatus('Nothing to copy.','error');return;}HandyKit.copyText(t,{successMessage:'Copied.',fallbackMessage:'Copy failed.'}).then(function(r){el_copyStatus.textContent=r.message;});});
if(typeof init==='function')init();
})();

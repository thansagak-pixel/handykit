(function(){'use strict';
const el_status=document.getElementById('status');
const el_copyBtn=document.getElementById('copy-btn');
const el_copyStatus=document.getElementById('copy-status');
const el_outputText=document.getElementById('output-text');
const el_outputMeta=document.getElementById('output-meta');
const el_resultGrid=document.getElementById('result-grid');
const el_value=document.getElementById('value');
const el_from=document.getElementById('from');
function setStatus(m,t){el_status.textContent=m;el_status.classList.toggle('is-success',t==='success');el_status.classList.toggle('is-error',t==='error');}
function clearOutput(){el_resultGrid.innerHTML='';el_outputText.value='';el_copyBtn.disabled=true;el_outputMeta.textContent='No result yet.';el_copyStatus.textContent='';}
function showStats(items){el_resultGrid.innerHTML='';items.forEach(function(i){const c=document.createElement('div');c.className='stat-card';const l=document.createElement('div');l.className='stat-label';l.textContent=i.label;const v=document.createElement('div');v.className='stat-value';v.textContent=i.value;c.appendChild(l);c.appendChild(v);el_resultGrid.appendChild(c);});}
function showText(t){el_outputText.value=t;el_copyBtn.disabled=t==='';el_outputMeta.textContent=t?t.length+' characters':'No result yet.';}
function run(){clearOutput();const raw=el_value.value.trim();const base=parseInt(el_from.value,10);if(!raw){setStatus('Enter a value.','error');return;}const neg=raw.startsWith('-');const s=neg?raw.slice(1):raw;const re={2:/^[01]+$/,8:/^[0-7]+$/,10:/^[0-9]+$/,16:/^[0-9a-fA-F]+$/}[base];if(!re.test(s)){setStatus('Invalid digits for base '+base+'.','error');return;}let n;try{n=BigInt((neg?'-':'')+s);}catch(e){setStatus('Invalid number.','error');return;}const out=[{label:'Binary',value:n.toString(2)},{label:'Octal',value:n.toString(8)},{label:'Decimal',value:n.toString(10)},{label:'Hexadecimal',value:n.toString(16)}];showStats(out);showText('bin: '+n.toString(2)+'\noct: '+n.toString(8)+'\ndec: '+n.toString(10)+'\nhex: '+n.toString(16));setStatus('Converted.','success');}
document.getElementById('run-btn').addEventListener('click',run);
document.getElementById('clear-btn').addEventListener('click',function(){el_value.value='';clearOutput();setStatus('Enter a value.','');});
el_copyBtn.addEventListener('click',function(){const t=el_outputText.value;if(!t){setStatus('Nothing to copy.','error');return;}HandyKit.copyText(t,{successMessage:'Copied.',fallbackMessage:'Copy failed.'}).then(function(r){el_copyStatus.textContent=r.message;});});
if(typeof init==='function')init();
})();

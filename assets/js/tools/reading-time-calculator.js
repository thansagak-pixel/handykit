(function(){'use strict';
const el_status=document.getElementById('status');
const el_copyBtn=document.getElementById('copy-btn');
const el_copyStatus=document.getElementById('copy-status');
const el_outputText=document.getElementById('output-text');
const el_outputMeta=document.getElementById('output-meta');
const el_resultGrid=document.getElementById('result-grid');
const el_text=document.getElementById('text');
const el_wpm=document.getElementById('wpm');
function setStatus(m,t){el_status.textContent=m;el_status.classList.toggle('is-success',t==='success');el_status.classList.toggle('is-error',t==='error');}
function clearOutput(){el_resultGrid.innerHTML='';el_outputText.value='';el_copyBtn.disabled=true;el_outputMeta.textContent='No result yet.';el_copyStatus.textContent='';}
function showStats(items){el_resultGrid.innerHTML='';items.forEach(function(i){const c=document.createElement('div');c.className='stat-card';const l=document.createElement('div');l.className='stat-label';l.textContent=i.label;const v=document.createElement('div');v.className='stat-value';v.textContent=i.value;c.appendChild(l);c.appendChild(v);el_resultGrid.appendChild(c);});}
function showText(t){el_outputText.value=t;el_copyBtn.disabled=t==='';el_outputMeta.textContent=t?t.length+' characters':'No result yet.';}
function run(){clearOutput();const inputText=el_text.value;const wpmVal=parseFloat(el_wpm.value)||200;const words=inputText.trim().split(/\s+/).filter(Boolean);const count=words.length;const minutes=count/wpmVal;const secs=Math.round(minutes*60);const m=Math.floor(secs/60);const s=secs%60;showStats([{label:'Word count',value:String(count)},{label:'Reading time',value:m+'m '+s+'s'},{label:'WPM',value:String(wpmVal)}]);showText(count+' words, ~'+m+'m '+s+'s at '+wpmVal+' wpm');setStatus('Calculated.','success');}
document.getElementById('run-btn').addEventListener('click',run);
document.getElementById('clear-btn').addEventListener('click',function(){el_text.value='';clearOutput();setStatus('Enter text.','');});
el_copyBtn.addEventListener('click',function(){const t=el_outputText.value;if(!t){setStatus('Nothing to copy.','error');return;}HandyKit.copyText(t,{successMessage:'Copied.',fallbackMessage:'Copy failed.'}).then(function(r){el_copyStatus.textContent=r.message;});});
if(typeof init==='function')init();
})();

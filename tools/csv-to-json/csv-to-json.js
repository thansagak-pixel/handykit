(function(){'use strict';
const el_status=document.getElementById('status');
const el_copyBtn=document.getElementById('copy-btn');
const el_copyStatus=document.getElementById('copy-status');
const el_outputText=document.getElementById('output-text');
const el_outputMeta=document.getElementById('output-meta');
const el_input=document.getElementById('input');
const el_header=document.getElementById('header');
function setStatus(m,t){el_status.textContent=m;el_status.classList.toggle('is-success',t==='success');el_status.classList.toggle('is-error',t==='error');}
function clearOutput(){el_outputText.value='';el_copyBtn.disabled=true;el_outputMeta.textContent='No result yet.';el_copyStatus.textContent='';}
function showText(t){el_outputText.value=t;el_copyBtn.disabled=t==='';el_outputMeta.textContent=t?t.length+' characters':'No result yet.';}
function parseCSV(text){const rows=[];let row=[];let field='';let inQuotes=false;let i=0;const n=text.length;while(i<n){const c=text[i];if(inQuotes){if(c==='"'){if(text[i+1]==='"'){field+='"';i+=2;continue;}inQuotes=false;i++;continue;}field+=c;i++;continue;}if(c==='"'){inQuotes=true;i++;continue;}if(c===','){row.push(field);field='';i++;continue;}if(c==='\n'){row.push(field);rows.push(row);row=[];field='';i++;continue;}if(c==='\r'){if(text[i+1]==='\n')i++;row.push(field);rows.push(row);row=[];field='';i++;continue;}field+=c;i++;}if(field!==''||row.length>0){row.push(field);rows.push(row);}if(inQuotes)throw new Error('Unterminated quoted field.');return rows;}
function run(){clearOutput();const text=el_input.value;if(text.trim()===''){setStatus('Enter CSV input.','error');return;}let rows;try{rows=parseCSV(text);}catch(e){setStatus(e.message,'error');return;}if(rows.length===0){setStatus('No data.','error');return;}let obj;const useHeader=el_header.checked;if(useHeader){const headers=rows[0];obj=rows.slice(1).filter(function(r){return r.length>1||r[0]!=='';}).map(function(r){const o={};headers.forEach(function(h,idx){o[h]=r[idx]===undefined?'':r[idx];});return o;});}else{obj=rows;}try{const json=JSON.stringify(obj,null,2);showText(json);setStatus('Converted.','success');}catch(e){setStatus('Failed to serialize.','error');}}
document.getElementById('run-btn').addEventListener('click',run);
document.getElementById('clear-btn').addEventListener('click',function(){el_input.value='';clearOutput();setStatus('Enter CSV input.','');});
el_copyBtn.addEventListener('click',function(){const t=el_outputText.value;if(!t){setStatus('Nothing to copy.','error');return;}HandyKit.copyText(t,{successMessage:'Copied.',fallbackMessage:'Copy failed.'}).then(function(r){el_copyStatus.textContent=r.message;});});
if(typeof init==='function')init();
})();

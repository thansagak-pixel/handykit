(function(){'use strict';
const el_status=document.getElementById('status');
const el_copyBtn=document.getElementById('copy-btn');
const el_copyStatus=document.getElementById('copy-status');
const el_outputText=document.getElementById('output-text');
const el_outputMeta=document.getElementById('output-meta');
const el_a=document.getElementById('a');
const el_b=document.getElementById('b');
function setStatus(m,t){el_status.textContent=m;el_status.classList.toggle('is-success',t==='success');el_status.classList.toggle('is-error',t==='error');}
function clearOutput(){el_outputText.value='';el_copyBtn.disabled=true;el_outputMeta.textContent='No result yet.';el_copyStatus.textContent='';}
function showText(t){el_outputText.value=t;el_copyBtn.disabled=t==='';el_outputMeta.textContent=t?t.length+' characters':'No result yet.';}
function diffLines(a,b){const A=a.split('\n');const B=b.split('\n');const m=A.length,n=B.length;const dp=Array.from({length:m+1},()=>Array(n+1).fill(0));for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)if(A[i]===B[j])dp[i][j]=1+dp[i+1][j+1];else dp[i][j]=Math.max(dp[i+1][j],dp[i][j+1]);const out=[];let i=0,j=0;while(i<m&&j<n){if(A[i]===B[j]){out.push('  '+A[i]);i++;j++;}else if(dp[i+1][j]>=dp[i][j+1]){out.push('- '+A[i]);i++;}else{out.push('+ '+B[j]);j++;}}while(i<m){out.push('- '+A[i]);i++;}while(j<n){out.push('+ '+B[j]);j++;}return out.join('\n');}
function run(){clearOutput();const out=diffLines(el_a.value,el_b.value);showText(out);setStatus('Compared.','success');}
document.getElementById('run-btn').addEventListener('click',run);
document.getElementById('clear-btn').addEventListener('click',function(){el_a.value='';el_b.value='';clearOutput();setStatus('Enter text.','');});
el_copyBtn.addEventListener('click',function(){const t=el_outputText.value;if(!t){setStatus('Nothing to copy.','error');return;}HandyKit.copyText(t,{successMessage:'Copied.',fallbackMessage:'Copy failed.'}).then(function(r){el_copyStatus.textContent=r.message;});});
if(typeof init==='function')init();
})();

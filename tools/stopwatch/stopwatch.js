(function(){'use strict';
const el_status=document.getElementById('status');
const el_display=document.getElementById('display');
const el_laps=document.getElementById('laps');
let start=null,elapsed=0,running=false,timer=null,lapCount=0;
function fmt(ms){const m=Math.floor(ms/60000),s=Math.floor((ms%60000)/1000),mss=ms%1000;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s+'.'+(mss<100?'0':'')+(mss<10?'0':'')+mss;}
function update(){el_display.textContent=fmt(elapsed+(running?Date.now()-start:0));}
document.getElementById('start').addEventListener('click',function(){if(running)return;running=true;start=Date.now();timer=setInterval(update,50);el_status.textContent='Running';});
document.getElementById('pause').addEventListener('click',function(){if(!running)return;elapsed+=Date.now()-start;running=false;clearInterval(timer);timer=null;update();el_status.textContent='Paused';});
document.getElementById('lap').addEventListener('click',function(){const t=elapsed+(running?Date.now()-start:0);lapCount++;const li=document.createElement('li');li.textContent='Lap '+lapCount+': '+fmt(t);el_laps.appendChild(li);});
document.getElementById('reset').addEventListener('click',function(){running=false;if(timer){clearInterval(timer);timer=null;}start=null;elapsed=0;lapCount=0;el_laps.innerHTML='';update();el_status.textContent='Reset';});
update();
if(typeof init==='function')init();
})();

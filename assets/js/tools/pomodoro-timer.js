(function(){'use strict';
const el_status=document.getElementById('status');
const el_display=document.getElementById('display');
const el_work=document.getElementById('work');
const el_break=document.getElementById('break');
let mode='work',remaining=25*60,running=false,timer=null;
function fmt(s){const m=Math.floor(s/60),sec=s%60;return (m<10?'0':'')+m+':'+(sec<10?'0':'')+sec;}
function update(){el_display.textContent=fmt(remaining);}
function tick(){if(!running)return;remaining--;if(remaining<=0){mode=mode==='work'?'break':'work';remaining=(mode==='work'?parseInt(el_work.value,10):parseInt(el_break.value,10))*60;el_status.textContent=mode==='work'?'Work session':'Break session';}update();}
document.getElementById('start').addEventListener('click',function(){if(running)return;running=true;if(!timer){remaining=(mode==='work'?parseInt(el_work.value,10):parseInt(el_break.value,10))*60;update();}timer=setInterval(tick,1000);el_status.textContent='Running';});
document.getElementById('pause').addEventListener('click',function(){running=false;if(timer){clearInterval(timer);timer=null;}el_status.textContent='Paused';});
document.getElementById('reset').addEventListener('click',function(){running=false;if(timer){clearInterval(timer);timer=null;}mode='work';remaining=parseInt(el_work.value,10)*60;update();el_status.textContent='Reset';});
update();
if(typeof init==='function')init();
})();

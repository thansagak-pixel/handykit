(function(){'use strict';
const el_status=document.getElementById('status');
const el_display=document.getElementById('display');
const el_mins=document.getElementById('mins');
const el_secs=document.getElementById('secs');
let endAt=0,remaining=60000,running=false,timer=null;
function fmt(ms){const s=Math.ceil(ms/1000);const m=Math.floor(s/60),sec=s%60;return (m<10?'0':'')+m+':'+(sec<10?'0':'')+sec;}
function update(){el_display.textContent=fmt(remaining);}
function tick(){if(!running)return;remaining=endAt-Date.now();if(remaining<=0){remaining=0;running=false;clearInterval(timer);timer=null;el_status.textContent='Complete';}update();}
document.getElementById('start').addEventListener('click',function(){if(running)return;if(remaining<=0){remaining=(parseInt(el_mins.value,10)||0)*60000+(parseInt(el_secs.value,10)||0)*1000;}if(remaining<=0){el_status.textContent='Set a duration.';return;}running=true;endAt=Date.now()+remaining;timer=setInterval(tick,250);el_status.textContent='Running';tick();});
document.getElementById('pause').addEventListener('click',function(){if(!running)return;remaining=endAt-Date.now();running=false;clearInterval(timer);timer=null;update();el_status.textContent='Paused';});
document.getElementById('reset').addEventListener('click',function(){running=false;if(timer){clearInterval(timer);timer=null;}remaining=(parseInt(el_mins.value,10)||0)*60000+(parseInt(el_secs.value,10)||0)*1000;update();el_status.textContent='Reset';});
remaining=(parseInt(el_mins.value,10)||0)*60000+(parseInt(el_secs.value,10)||0)*1000;update();
if(typeof init==='function')init();
})();

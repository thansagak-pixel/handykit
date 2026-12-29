(function(){'use strict';
const el_status=document.getElementById('status');
const el_list=document.getElementById('list');
const el_new=document.getElementById('newItem');
let items=[];try{items=JSON.parse(localStorage.getItem('handykit-checklist')||'[]');}catch(e){items=[];}
function save(){try{localStorage.setItem('handykit-checklist',JSON.stringify(items));}catch(e){}}
function render(){el_list.innerHTML='';items.forEach(function(it,idx){const li=document.createElement('li');const cb=document.createElement('input');cb.type='checkbox';cb.checked=!!it.done;cb.addEventListener('change',function(){items[idx].done=cb.checked;save();render();});const span=document.createElement('span');span.textContent=it.text;span.style.textDecoration=it.done?'line-through':'none';const del=document.createElement('button');del.textContent='Delete';del.addEventListener('click',function(){items.splice(idx,1);save();render();});li.appendChild(cb);li.appendChild(span);li.appendChild(del);el_list.appendChild(li);});}
document.getElementById('add-btn').addEventListener('click',function(){const t=el_new.value.trim();if(!t){el_status.textContent='Enter an item.';return;}items.push({text:t,done:false});el_new.value='';save();render();el_status.textContent='Added.';});
document.getElementById('clearDone-btn').addEventListener('click',function(){items=items.filter(function(i){return !i.done;});save();render();el_status.textContent='Cleared completed.';});
render();
if(typeof init==='function')init();
})();

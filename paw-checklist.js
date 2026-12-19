// paw-checklist.js - 賞陶集章清單
(function(){
 const KEY="wugu_observation_checklist_v1";let state={};
 try{state=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(_){}
 const boxes=document.querySelectorAll('#observation-list input[type="checkbox"]');
 const txt=document.getElementById('check-progress-text'),bar=document.getElementById('check-progress-bar'),reset=document.getElementById('reset-checklist-btn'),modal=document.getElementById('badge-modal');
 function update(show){let n=0;boxes.forEach(cb=>{cb.checked=!!state[cb.dataset.key];cb.closest('li')?.classList.toggle('is-complete',cb.checked);if(cb.checked)n++});
 const total=boxes.length||3;if(txt)txt.textContent=`${n} / ${total}`;if(bar)bar.style.width=`${Math.round(n/total*100)}%`;if(show&&n===total&&modal)modal.hidden=false;}
 boxes.forEach(cb=>cb.addEventListener('change',()=>{state[cb.dataset.key]=cb.checked;localStorage.setItem(KEY,JSON.stringify(state));update(true)}));
 reset?.addEventListener('click',()=>{state={};localStorage.removeItem(KEY);update(false)});update(false);
})();
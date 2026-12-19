// 陶陶互動導覽員：桌機跟隨滑鼠，手機固定角落
(() => {
'use strict';
function init(){
 if(document.querySelector('.cursor-taotao')) return;
 const g=document.createElement('div'); g.className='cursor-taotao';
 g.innerHTML='<div class="cursor-taotao-bubble">嗨！跟我一起逛五穀文化村吧！</div><div class="cursor-taotao-hat">🌱</div><div class="cursor-taotao-face"><i></i><i></i><b></b></div><div class="cursor-taotao-body">🏺</div>';
 Object.assign(g.style,{position:'fixed',left:'0',top:'0',width:'82px',height:'112px',zIndex:'2147483000',pointerEvents:'none',display:'block',opacity:'1',visibility:'visible',transform:'translate3d(20px,120px,0)',filter:'drop-shadow(0 6px 8px rgba(55,40,25,.22))'});
 document.body.appendChild(g);
 const touch=window.matchMedia('(pointer: coarse)').matches || window.innerWidth<=700;
 if(touch){
  g.style.left='auto';g.style.top='auto';g.style.right='12px';g.style.bottom='18px';g.style.pointerEvents='auto';g.style.cursor='pointer';
  g.addEventListener('click',()=>g.classList.toggle('bubble-open')); return;
 }
 let x=window.innerWidth-105,y=window.innerHeight-135,tx=x,ty=y,raf=0;
 window.addEventListener('pointermove',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;tx=Math.max(4,Math.min(innerWidth-86,e.clientX+22));ty=Math.max(4,Math.min(innerHeight-116,e.clientY+18));},{passive:true});
 const tick=()=>{x+=(tx-x)*.16;y+=(ty-y)*.16;g.style.transform=`translate3d(${x}px,${y}px,0)`;raf=requestAnimationFrame(tick)};
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)raf=requestAnimationFrame(tick);
 else window.addEventListener('pointermove',()=>{g.style.transform=`translate3d(${tx}px,${ty}px,0)`},{passive:true});
 addEventListener('pagehide',()=>cancelAnimationFrame(raf),{once:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
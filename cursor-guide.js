// 陶陶互動導覽員：桌機跟隨滑鼠，手機固定在角落
(() => {
  'use strict';
  function initTaotao() {
    if (document.querySelector('.cursor-taotao')) return;
    const guide = document.createElement('button');
    guide.type = 'button';
    guide.className = 'cursor-taotao';
    guide.setAttribute('aria-label', '陶陶導覽員，點我看歡迎訊息');
    guide.innerHTML = '<span class="cursor-taotao-bubble">嗨！跟我一起逛五穀文化村吧！</span><span class="cursor-taotao-hat">🌱</span><span class="cursor-taotao-face"><i></i><i></i><b></b></span><span class="cursor-taotao-body">🏺</span>';
    Object.assign(guide.style, {
      position:'fixed', left:'0', top:'0', width:'82px', height:'112px',
      padding:'0', border:'0', background:'transparent', cursor:'default',
      zIndex:'2147483000', pointerEvents:'none', display:'block',
      opacity:'1', visibility:'visible', transform:'translate3d(20px,120px,0)',
      filter:'drop-shadow(0 6px 8px rgba(55,40,25,.22))'
    });
    document.body.appendChild(guide);

    const coarse = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 700;
    const bubble = guide.querySelector('.cursor-taotao-bubble');
    if (coarse) {
      guide.classList.add('taotao-mobile');
      guide.style.left='auto'; guide.style.top='auto'; guide.style.right='12px'; guide.style.bottom='18px';
      guide.style.transform='none'; guide.style.pointerEvents='auto'; guide.style.cursor='pointer';
      guide.addEventListener('click', () => {
        const shown = guide.classList.toggle('bubble-open');
        guide.setAttribute('aria-label', shown ? '收起陶陶訊息' : '陶陶導覽員，點我看歡迎訊息');
      });
      return;
    }

    let x= Math.max(10, window.innerWidth-105), y=Math.max(10,window.innerHeight-135);
    let tx=x, ty=y, raf=0;
    const move = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      tx=Math.max(4,Math.min(window.innerWidth-86,e.clientX+22));
      ty=Math.max(4,Math.min(window.innerHeight-116,e.clientY+18));
      guide.style.opacity='1';
    };
    window.addEventListener('pointermove',move,{passive:true});
    const animate=()=>{
      x+=(tx-x)*.16; y+=(ty-y)*.16;
      guide.style.transform=`translate3d(${x}px,${y}px,0)`;
      raf=requestAnimationFrame(animate);
    };
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) raf=requestAnimationFrame(animate);
    else window.addEventListener('pointermove',e=>{move(e);guide.style.transform=`translate3d(${tx}px,${ty}px,0)`;},{passive:true});
    window.addEventListener('pagehide',()=>cancelAnimationFrame(raf),{once:true});
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',initTaotao,{once:true});
  else initTaotao();
})();

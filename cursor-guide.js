/* TaoTao autonomous guide — wandering, pausing and greeting */
(() => {
  'use strict';
  const start = () => {
    if (document.querySelector('.taotao-wanderer')) return;

    const root = document.createElement('div');
    root.className = 'taotao-wanderer';
    root.setAttribute('aria-label', '陶陶導覽員');
    root.innerHTML = `
      <div class="taotao-speech" aria-live="polite">嗨！跟我一起逛五穀文化村吧！</div>
      <img class="taotao-art" src="images/taotao.png" alt="陶陶：戴草帽、拿地圖的陶藝村小導覽員">
    `;
    document.body.appendChild(root);

    const style = document.createElement('style');
    style.textContent = `
      .taotao-wanderer{position:fixed;left:0;top:0;width:clamp(82px,10vw,126px);z-index:9998;
        pointer-events:none;will-change:transform;transform:translate3d(12px,110px,0);
        filter:drop-shadow(0 7px 8px rgba(64,43,28,.18));}
      .taotao-art{display:block;width:100%;height:auto;user-select:none;-webkit-user-drag:none;
        transform-origin:50% 88%;animation:taotao-step .72s ease-in-out infinite alternate;}
      .taotao-wanderer.rest .taotao-art{animation:none;transform:rotate(-2deg);}
      .taotao-wanderer.wave .taotao-art{animation:taotao-wave .55s ease-in-out 3;}
      .taotao-speech{position:absolute;left:50%;bottom:94%;width:max-content;max-width:190px;
        padding:9px 13px;border:2px solid #fff;border-radius:16px;background:#fff8e9;
        color:#62452f;font:700 13px/1.45 system-ui,sans-serif;text-align:center;
        box-shadow:0 3px 12px #573b2725;opacity:0;transform:translate(-50%,8px) scale(.92);
        transition:opacity .25s,transform .25s;white-space:normal;}
      .taotao-speech:after{content:"";position:absolute;left:50%;top:100%;border:7px solid transparent;
        border-top-color:#fff8e9;transform:translateX(-50%);}
      .taotao-wanderer.talk .taotao-speech{opacity:1;transform:translate(-50%,0) scale(1);}
      @keyframes taotao-step{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-7px) rotate(3deg)}}
      @keyframes taotao-wave{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg)}50%{transform:rotate(6deg)}75%{transform:rotate(-5deg)}}
      @media(prefers-reduced-motion:reduce){.taotao-art{animation:none!important}}
    `;
    document.head.appendChild(style);

    const messages = [
      '嗨！跟我一起逛五穀文化村吧！',
      '前面有好多有趣的陶藝故事喔！',
      '記得看看窯場，認識陶器怎麼誕生！',
      '要不要去體驗手作陶藝呢？',
      '慢慢逛，我會陪你一起探索！'
    ];
    let x = Math.max(12, innerWidth - 150), y = Math.max(80, innerHeight - 220);
    let tx = x, ty = y, frame = 0, timer, speechTimer;
    const bounds = () => ({
      maxX: Math.max(8, innerWidth - root.getBoundingClientRect().width - 8),
      maxY: Math.max(76, innerHeight - root.getBoundingClientRect().height - 12)
    });
    const moveToNextSpot = () => {
      const b = bounds();
      tx = 8 + Math.random() * Math.max(0, b.maxX - 8);
      ty = 70 + Math.random() * Math.max(0, b.maxY - 70);
      root.classList.remove('rest');
      root.classList.add('talk');
      root.querySelector('.taotao-speech').textContent = messages[Math.floor(Math.random()*messages.length)];
      clearTimeout(speechTimer);
      speechTimer = setTimeout(() => root.classList.remove('talk'), 2600);
      clearTimeout(timer);
      timer = setTimeout(() => {
        root.classList.add('rest', 'wave');
        setTimeout(() => root.classList.remove('wave'), 1700);
        timer = setTimeout(moveToNextSpot, 2200 + Math.random()*2600);
      }, 3500 + Math.random()*2200);
    };
    const animate = () => {
      x += (tx-x)*.035; y += (ty-y)*.035;
      root.style.transform = `translate3d(${x}px,${y}px,0)`;
      frame = requestAnimationFrame(animate);
    };
    const sayHello = () => {
      root.classList.add('talk','wave');
      root.querySelector('.taotao-speech').textContent = '你好呀！今天想探索哪裡呢？';
      clearTimeout(speechTimer);
      speechTimer = setTimeout(() => root.classList.remove('talk','wave'), 2600);
    };
    root.addEventListener('click', sayHello);
    root.style.pointerEvents = 'auto';
    root.style.cursor = 'pointer';
    root.querySelector('.taotao-art').draggable = false;
    addEventListener('resize', () => {
      const b = bounds(); tx = Math.min(tx,b.maxX); ty = Math.min(ty,b.maxY);
    }, {passive:true});
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) frame = requestAnimationFrame(animate);
    moveToNextSpot();
    addEventListener('pagehide', () => { cancelAnimationFrame(frame); clearTimeout(timer); clearTimeout(speechTimer); }, {once:true});
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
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
      <img class="taotao-art" src="data:image/webp;base64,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" alt="陶陶：戴草帽、拿地圖的陶藝村小導覽員">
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
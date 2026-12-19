// cursor-guide.js - 陶陶跟隨滑鼠的互動導覽員
(() => {
  'use strict';

  const guide = document.createElement('div');
  guide.className = 'cursor-taotao';
  guide.setAttribute('aria-label', '陶陶導覽員');
  guide.innerHTML = `
    <div class="cursor-taotao-bubble">嗨！跟我一起逛逛吧！</div>
    <div class="cursor-taotao-hat"><span>🌱</span></div>
    <div class="cursor-taotao-face">
      <i class="eye eye-left"></i><i class="eye eye-right"></i>
      <i class="cheek cheek-left"></i><i class="cheek cheek-right"></i>
      <span class="mouth"></span>
    </div>
    <div class="cursor-taotao-body"><span>🏺</span></div>
  `;
  document.body.appendChild(guide);

  let targetX = Math.max(12, window.innerWidth - 100);
  let targetY = Math.max(12, window.innerHeight - 135);
  let currentX = targetX;
  let currentY = targetY;
  guide.classList.add('is-following');
  let frame = 0;

  window.addEventListener('pointermove', (event) => {
    targetX = Math.min(window.innerWidth - 78, Math.max(8, event.clientX + 24));
    targetY = Math.min(window.innerHeight - 112, Math.max(8, event.clientY + 18));
    guide.classList.add('is-following');
  }, { passive: true });

  function follow() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    guide.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    frame = window.requestAnimationFrame(follow);
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    frame = window.requestAnimationFrame(follow);
  } else {
    guide.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    window.addEventListener('pointermove', (event) => {
      guide.style.transform = `translate3d(${Math.min(window.innerWidth - 78, event.clientX + 24)}px, ${Math.min(window.innerHeight - 112, event.clientY + 18)}px, 0)`;
    }, { passive: true });
  }
  window.addEventListener('pagehide', () => window.cancelAnimationFrame(frame), { once: true });
})();

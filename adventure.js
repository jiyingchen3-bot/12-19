// adventure.js - interactive Wugu village map, quests and collectible badge
(() => {
  'use strict';
  const KEY = 'wugu_adventure_progress_v1';
  const defaults = { village: false, kiln: false, craft: false, badge: false };
  let progress;
  try { progress = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
  catch { progress = { ...defaults }; }

  const cards = [...document.querySelectorAll('[data-adventure-task]')];
  const count = document.getElementById('adventure-count');
  const bar = document.getElementById('adventure-progress');
  const reward = document.getElementById('adventure-reward');

  function render() {
    const done = Object.values(progress).filter(Boolean).length;
    if (count) count.textContent = `${done} / 4`;
    if (bar) bar.style.width = `${done * 25}%`;
    cards.forEach((button) => {
      const complete = Boolean(progress[button.dataset.adventureTask]);
      button.textContent = complete ? '✓ 已完成' : '完成任務';
      button.closest('.mission-card')?.classList.toggle('is-done', complete);
      button.setAttribute('aria-pressed', String(complete));
    });
    if (reward) {
      const unlocked = done === 4;
      reward.classList.toggle('is-unlocked', unlocked);
      reward.innerHTML = unlocked
        ? '<span class="reward-lock">🏅</span><span><strong>陶氣冒險家徽章已解鎖！</strong><small>太棒了！你完成了四項探索任務。</small></span>'
        : '<span class="reward-lock">🔒</span><span><strong>陶氣冒險家徽章</strong><small>完成 4 個任務即可解鎖！</small></span>';
    }
    try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch { /* storage may be unavailable */ }
  }

  cards.forEach((button) => button.addEventListener('click', () => {
    const key = button.dataset.adventureTask;
    if (!(key in defaults)) return;
    progress[key] = !progress[key];
    render();
  }));

  render();
})();

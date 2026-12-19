// paw-checklist.js - 賞陶集章清單、手機選單、預約彈窗與複製地址
(function () {
  const CHECK_KEY = "wugu_observation_checklist_v1";
  let state = JSON.parse(localStorage.getItem(CHECK_KEY) || "{}");

  const checkboxes = document.querySelectorAll('#observation-list input[type="checkbox"]');
  const progressText = document.getElementById("check-progress-text");
  const progressBar = document.getElementById("check-progress-bar");
  const resetBtn = document.getElementById("reset-checklist-btn");
  const badgeModal = document.getElementById("badge-modal");

  function updateChecklist(triggerModal) {
    let done = 0;
    checkboxes.forEach((cb) => {
      const checked = Boolean(state[cb.dataset.key]);
      cb.checked = checked;
      if (checked) done += 1;
    });
    const total = checkboxes.length || 3;
    if (progressText) progressText.textContent = `${done} / ${total}`;
    if (progressBar) progressBar.style.width = `${Math.round((done / total) * 100)}%`;

    if (triggerModal && done === total && badgeModal) {
      badgeModal.hidden = false;
    }
  }

  checkboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      state[cb.dataset.key] = cb.checked;
      localStorage.setItem(CHECK_KEY, JSON.stringify(state));
      updateChecklist(true);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state = {};
      localStorage.removeItem(CHECK_KEY);
      updateChecklist(false);
    });
  }

  updateChecklist(false);

})();

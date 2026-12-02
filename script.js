(() => {
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  const evidenceButtons = Array.from(document.querySelectorAll('[data-evidence-toggle]'));
  const motionToggle = document.getElementById('motion-toggle');

  function activateTab(nextTab, moveFocus = false) {
    if (!nextTab) return;
    const targetId = nextTab.getAttribute('data-tab-target');

    tabs.forEach((tab) => {
      const isSelected = tab === nextTab;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    panels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });

    if (moveFocus) {
      nextTab.focus();
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      activateTab(tab, false);
    });

    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;

      if (event.key === 'ArrowRight') {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === 'ArrowLeft') {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = tabs.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  evidenceButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const detailId = button.getAttribute('data-evidence-toggle');
      const detailBox = detailId ? document.getElementById(detailId) : null;
      if (!detailBox) return;

      const willOpen = detailBox.hidden;
      detailBox.hidden = !willOpen;
      button.setAttribute('aria-expanded', String(willOpen));
      button.textContent = willOpen ? '근거 상세 닫기' : '근거 상세 보기';
    });
  });

  if (motionToggle) {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let reduced = prefersReduced;

    const applyMotionState = () => {
      document.body.classList.toggle('reduce-motion', reduced);
      motionToggle.setAttribute('aria-pressed', String(reduced));
      motionToggle.textContent = reduced ? '모션 줄이기: ON' : '모션 줄이기: OFF';
    };

    applyMotionState();

    motionToggle.addEventListener('click', () => {
      reduced = !reduced;
      applyMotionState();
    });
  }
})();

(() => {
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  const evidenceButtons = Array.from(document.querySelectorAll('[data-evidence-toggle]'));
  const motionToggle = document.getElementById('motion-toggle');
  const animalButtons = Array.from(document.querySelectorAll('.animal-btn'));
  const animalLive = document.getElementById('animal-live');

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

  animalButtons.forEach((button) => {
    const bubble = button.querySelector('.animal-bubble');
    const hoverLine = button.getAttribute('data-hover-line') || '';
    const actionLine = button.getAttribute('data-action-line') || hoverLine;
    let actTimer = null;
    let talkTimer = null;

    button.addEventListener('mouseenter', () => {
      if (bubble && !button.classList.contains('is-talking')) {
        bubble.textContent = hoverLine;
      }
    });

    button.addEventListener('focus', () => {
      if (bubble && !button.classList.contains('is-talking')) {
        bubble.textContent = hoverLine;
      }
    });

    button.addEventListener('click', () => {
      animalButtons.forEach((other) => {
        if (other !== button) {
          other.classList.remove('is-talking');
          const otherBubble = other.querySelector('.animal-bubble');
          if (otherBubble) {
            otherBubble.textContent = other.getAttribute('data-hover-line') || '';
          }
        }
      });

      if (actTimer) clearTimeout(actTimer);
      if (talkTimer) clearTimeout(talkTimer);

      button.classList.remove('is-acting');
      void button.offsetWidth;
      button.classList.add('is-acting', 'is-talking');

      if (bubble) {
        bubble.textContent = actionLine;
      }
      if (animalLive) {
        animalLive.textContent = actionLine;
      }

      actTimer = window.setTimeout(() => {
        button.classList.remove('is-acting');
      }, 600);

      talkTimer = window.setTimeout(() => {
        button.classList.remove('is-talking');
        if (bubble) {
          bubble.textContent = hoverLine;
        }
      }, 2000);
    });
  });
})();

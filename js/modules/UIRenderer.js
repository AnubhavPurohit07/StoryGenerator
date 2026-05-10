/**
 * UIRenderer.js
 * ─────────────────────────────────────────────────────────────
 * Handles all DOM mutations: rendering story text, choice
 * buttons, ending screens, path summaries, and toasts.
 *
 * Public API:
 *   renderNode(node, instant?)  — full node render
 *   renderChoices(node, el)     — inject choice buttons
 *   renderEnding(node, instant) — ending screen
 *   renderPathSummary(el)       — decision history list
 *   showToast(msg, duration?)   — bottom notification
 *   transition(fn)              — fade overlay → fn() → fade in
 * ─────────────────────────────────────────────────────────────
 */

'use strict';

const UIRenderer = (() => {

  let toastTimer = null;

  /* ── Internal helpers ────────────────────────────────────── */

  function el(id) { return document.getElementById(id); }

  /** Scroll the story card to the top smoothly */
  function scrollTop() {
    const card = el('storyCard');
    if (card) setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  }

  /* ── Public API ──────────────────────────────────────────── */

  return {

    /**
     * Render a complete story node (text + choices OR ending).
     * @param {Object}  node    — story node object
     * @param {boolean} instant — skip typewriter animation
     */
    renderNode(node, instant = false) {
      const textEl     = el('storyText');
      const choicesEl  = el('choicesArea');
      const endingEl   = el('endingScreen');
      const sceneLbl   = el('sceneTitleEl');
      const sceneIcon  = el('sceneIcon');
      const cntEl      = el('choicesMadeEl');

      // Scene label
      if (sceneLbl)  sceneLbl.textContent  = node.scene || 'Chapter';
      if (sceneIcon) sceneIcon.textContent = node.icon  || '📖';

      // Choices-made counter
      if (cntEl) cntEl.textContent = StateManager.get().choicesMade;

      if (node.ending) {
        /* ── Ending flow ── */
        choicesEl.classList.remove('visible');
        choicesEl.innerHTML = '';
        endingEl.removeAttribute('hidden');
        this.renderEnding(node, instant);

      } else {
        /* ── Normal node flow ── */
        endingEl.setAttribute('hidden', '');
        choicesEl.classList.remove('visible');
        choicesEl.innerHTML = '';

        const showChoices = () => {
          this.renderChoices(node, choicesEl);
          requestAnimationFrame(() => choicesEl.classList.add('visible'));
        };

        if (instant) {
          TypewriterModule.skip(textEl, node.text);
          showChoices();
        } else {
          TypewriterModule.run(textEl, node.text, showChoices);
        }
      }

      ProgressTracker.render(node);
      scrollTop();
    },

    /**
     * Build and inject choice <button> elements.
     * Handles locked (conditional) choices.
     */
    renderChoices(node, container) {
      container.innerHTML = '';
      const flags = StateManager.get().flags;

      (node.choices || []).forEach((choice, idx) => {
        const isLocked = choice.condition && !flags[choice.condition];

        const btn = document.createElement('button');
        btn.className    = 'choice-btn' + (isLocked ? ' locked' : '');
        btn.disabled     = isLocked;
        btn.dataset.index = idx + 1;
        btn.setAttribute('aria-label',
          isLocked ? `Locked: ${choice.lockedHint || choice.label}` : choice.label
        );

        // Number badge
        const num = document.createElement('span');
        num.className   = 'choice-number';
        num.textContent = idx + 1;
        num.setAttribute('aria-hidden', 'true');

        // Content
        const content  = document.createElement('div');
        content.className = 'choice-content';

        const labelEl  = document.createElement('span');
        labelEl.className   = 'choice-label';
        labelEl.textContent = isLocked
          ? (choice.lockedHint || choice.label)
          : choice.label;
        content.appendChild(labelEl);

        if (!isLocked && choice.hint) {
          const hintEl = document.createElement('span');
          hintEl.className   = 'choice-hint';
          hintEl.textContent = choice.hint;
          content.appendChild(hintEl);
        }

        btn.appendChild(num);
        btn.appendChild(content);

        if (isLocked) {
          const lockEl = document.createElement('span');
          lockEl.className   = 'choice-lock-icon';
          lockEl.textContent = '🔒';
          lockEl.setAttribute('aria-hidden', 'true');
          btn.appendChild(lockEl);
        } else {
          btn.addEventListener('click', () => StoryEngine.choose(choice, btn));
        }

        container.appendChild(btn);
      });
    },

    /**
     * Render the ending screen content.
     */
    renderEnding(node, instant) {
      const badgeEl    = el('endingBadge');
      const labelEl    = el('endingLabel');
      const titleEl    = el('endingTitle');
      const subtitleEl = el('endingSubtitle');
      const summaryEl  = el('pathSummary');
      const textEl     = el('storyText');
      const choicesEl  = el('choicesArea');

      if (badgeEl)    badgeEl.textContent    = node.endingBadge   || '📖';
      if (titleEl)    titleEl.textContent    = node.endingTitle   || 'The End';
      if (subtitleEl) subtitleEl.textContent = node.endingSubtitle || '';

      if (labelEl) {
        const map = {
          good:    '✦ Good Ending',
          bad:     '✦ Dark Ending',
          secret:  '✦ Secret Ending',
          neutral: '✦ Ending'
        };
        labelEl.textContent = map[node.endingType] || '✦ Ending';
        labelEl.className   = 'ending-label ' + (node.endingType || 'neutral');
      }

      // Final story passage
      if (instant) TypewriterModule.skip(textEl, node.text);
      else         TypewriterModule.run(textEl, node.text, () => {});

      // Journey summary
      if (summaryEl) this.renderPathSummary(summaryEl);

      // "Play again" button in the choices area
      choicesEl.innerHTML = '';
      const restartBtn = document.createElement('button');
      restartBtn.className = 'choice-btn';
      restartBtn.innerHTML = `
        <span class="choice-number" aria-hidden="true">↺</span>
        <div class="choice-content">
          <span class="choice-label">Begin a new story</span>
          <span class="choice-hint">Your choices will lead somewhere different.</span>
        </div>`;
      restartBtn.addEventListener('click', () => StoryEngine.restart());
      choicesEl.appendChild(restartBtn);
      requestAnimationFrame(() => choicesEl.classList.add('visible'));
    },

    /**
     * Build the "Your Journey" decision history list.
     */
    renderPathSummary(container) {
      container.innerHTML = '';
      const history = StateManager.get().choiceHistory;
      if (!history.length) return;

      const title = document.createElement('div');
      title.className   = 'path-summary-title';
      title.textContent = 'Your Journey';
      container.appendChild(title);

      history.forEach((entry, i) => {
        const step = document.createElement('div');
        step.className = 'path-step';
        step.innerHTML = `
          <span class="path-step-num">${i + 1}.</span>
          <span class="path-step-text">${entry.choiceLabel}</span>`;
        container.appendChild(step);
      });
    },

    /**
     * Show a brief toast notification at the bottom of the viewport.
     * @param {string} msg
     * @param {number} duration — ms (default 2400)
     */
    showToast(msg, duration = 2400) {
      const toast = el('toast');
      if (!toast) return;
      if (toastTimer) clearTimeout(toastTimer);
      toast.textContent = msg;
      toast.classList.add('show');
      toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
    },

    /**
     * Wrap a function in a fade-overlay transition.
     * @param {Function} fn — called at the darkest point of the fade
     */
    async transition(fn) {
      const overlay = el('transitionOverlay');
      if (overlay) overlay.classList.add('active');
      await new Promise(r => setTimeout(r, 260));
      fn();
      await new Promise(r => setTimeout(r, 80));
      if (overlay) overlay.classList.remove('active');
    }
  };

})();

/**
 * StoryEngine.js
 * ─────────────────────────────────────────────────────────────
 * Core engine that drives node transitions and game flow.
 *
 * Public API:
 *   start(instant?)   — boot the story from the 'start' node
 *   choose(choice, btn) — process a player's choice
 *   restart()         — reset state and return to start
 * ─────────────────────────────────────────────────────────────
 */

'use strict';

const StoryEngine = (() => {

  return {

    /**
     * Initialise the story at the 'start' node.
     * @param {boolean} instant — skip typewriter on first render
     */
    start(instant = false) {
      StateManager.reset();
      StateManager.goTo('start');
      const node = STORY_DATA['start'];
      UIRenderer.renderNode(node, instant);
    },

    /**
     * Process a player's choice selection.
     * @param {Object}      choice — the choice object from STORY_DATA
     * @param {HTMLElement} btnEl  — the clicked button (for visual feedback)
     */
    choose(choice, btnEl) {
      // Disable all choice buttons immediately (prevent double-click / spam)
      document.querySelectorAll('.choice-btn').forEach(b => { b.disabled = true; });

      // Highlight the selected button
      if (btnEl) btnEl.classList.add('selected');

      // Persist to state
      StateManager.recordChoice(
        StateManager.get().currentNode,
        choice.label,
        choice.next
      );
      if (choice.setsFlag) StateManager.setFlag(choice.setsFlag);

      // Resolve the next node
      const nextNode = STORY_DATA[choice.next];
      if (!nextNode) {
        UIRenderer.showToast('⚠ Story path not found: ' + choice.next);
        return;
      }

      StateManager.goTo(choice.next);

      // Transition overlay → render next node
      UIRenderer.transition(() => {
        UIRenderer.renderNode(nextNode, false);
      });
    },

    /**
     * Reset everything and return to the beginning.
     */
    restart() {
      UIRenderer.transition(() => {
        this.start(false);
        UIRenderer.showToast('↺ Story restarted');
      });
    }
  };

})();

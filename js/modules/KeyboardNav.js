/**
 * KeyboardNav.js
 * ─────────────────────────────────────────────────────────────
 * Keyboard shortcuts for the story engine:
 *
 *   1 / 2 / 3 / 4  — select choice by number
 *   Space / Enter  — skip typewriter animation (when running)
 *   R              — restart story
 *   T              — toggle light / dark theme
 *
 * Clicking or tapping the story text area also skips the
 * typewriter animation.
 * ─────────────────────────────────────────────────────────────
 */

'use strict';

const KeyboardNav = (() => {

  function skipTypewriter() {
    const textEl = document.getElementById('storyText');
    const nodeId = StateManager.get().currentNode;
    const node   = STORY_DATA[nodeId];
    if (textEl && node) TypewriterModule.skip(textEl, node.text);
  }

  return {

    init() {

      /* ── Global keydown handler ─────────────────────────── */
      document.addEventListener('keydown', (e) => {

        // Skip typewriter: Space or Enter
        if (e.key === ' ' || e.key === 'Enter') {
          if (TypewriterModule.isRunning()) {
            e.preventDefault();
            skipTypewriter();
            return;
          }
        }

        // Number keys 1–4 → click the matching choice button
        const num = parseInt(e.key, 10);
        if (!isNaN(num) && num >= 1 && num <= 4) {
          if (TypewriterModule.isRunning()) return;
          const btn = document.querySelector(
            `.choice-btn[data-index="${num}"]:not(:disabled):not(.locked)`
          );
          if (btn) btn.click();
          return;
        }

        // R → restart (but not Ctrl+R / Cmd+R browser reload)
        if ((e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey) {
          if (TypewriterModule.isRunning()) return;
          StoryEngine.restart();
          return;
        }

        // T → theme toggle
        if (e.key === 't' || e.key === 'T') {
          ThemeController.toggle();
        }
      });

      /* ── Click / tap on story text area to skip ─────────── */
      const textArea = document.getElementById('storyTextArea');
      if (textArea) {
        textArea.addEventListener('click', () => {
          if (TypewriterModule.isRunning()) skipTypewriter();
        });

        textArea.addEventListener('keydown', (e) => {
          if (e.key === ' ' && TypewriterModule.isRunning()) {
            e.preventDefault();
            skipTypewriter();
          }
        });
      }
    }
  };

})();

/**
 * app.js — The Last Archivist
 * ─────────────────────────────────────────────────────────────
 * Entry point. Bootstraps every module once the DOM is ready.
 *
 * Load order in index.html (all before this file):
 *   1. js/data/story.js          → STORY_DATA
 *   2. js/modules/StateManager.js
 *   3. js/modules/TypewriterModule.js
 *   4. js/modules/ProgressTracker.js
 *   5. js/modules/ThemeController.js
 *   6. js/modules/ParticlesModule.js
 *   7. js/modules/UIRenderer.js
 *   8. js/modules/StoryEngine.js
 *   9. js/modules/KeyboardNav.js
 *  10. app.js   ← this file
 * ─────────────────────────────────────────────────────────────
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Theme — apply before first paint to avoid flicker */
  ThemeController.init();

  /* 2. Atmospheric particles */
  ParticlesModule.init();

  /* 3. Keyboard shortcuts */
  KeyboardNav.init();

  /* 4. Restart button in the footer */
  const restartBtn = document.getElementById('restartBtn');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => StoryEngine.restart());
  }

  /* 5. Theme-toggle button in the footer */
  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => ThemeController.toggle());
  }

  /* 6. Boot the story */
  StoryEngine.start(false);

});

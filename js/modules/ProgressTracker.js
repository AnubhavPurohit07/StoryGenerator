/**
 * ProgressTracker.js
 * ─────────────────────────────────────────────────────────────
 * Calculates and renders the story-progress bar and chapter label.
 *
 * DOM targets (must exist in index.html):
 *   #progressFill    — the coloured fill div inside the track
 *   #progressPct     — "42% explored" text
 *   #progressChapter — chapter name label
 *   #progressBar     — wrapper (receives aria-valuenow)
 * ─────────────────────────────────────────────────────────────
 */

'use strict';

const ProgressTracker = (() => {

  /** Maps story chapter strings → short display labels */
  const CHAPTER_LABELS = {
    'Act I — The Arrival':      'Act I',
    'Act II — The Archive':     'Act II',
    'Act III — The Reckoning':  'Act III',
    'Epilogue':                  'Epilogue',
    'Epilogue — Revelation':     'Epilogue ✦ Secret'
  };

  return {
    /**
     * Update every progress-related DOM element for the given node.
     * @param {Object} node — current story node
     */
    render(node) {
      const pct     = StateManager.progressPercent();
      const fill    = document.getElementById('progressFill');
      const pctEl   = document.getElementById('progressPct');
      const chapEl  = document.getElementById('progressChapter');
      const barEl   = document.getElementById('progressBar');

      if (fill)  fill.style.width  = pct + '%';
      if (pctEl) pctEl.textContent = pct + '% explored';

      if (chapEl) {
        const raw   = node.chapter || 'Prologue';
        chapEl.textContent = CHAPTER_LABELS[raw] || raw;
      }

      if (barEl) barEl.setAttribute('aria-valuenow', pct);
    }
  };

})();

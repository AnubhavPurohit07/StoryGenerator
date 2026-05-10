/**
 * ThemeController.js
 * ─────────────────────────────────────────────────────────────
 * Manages light / dark theme toggling.
 *
 * Behaviour:
 *   - On init: loads saved preference from localStorage, or
 *     falls back to the OS prefers-color-scheme setting.
 *   - toggle(): flips the theme, persists to localStorage,
 *     and fires a toast notification.
 *   - apply(): sets data-theme on <html> and updates button UI.
 *
 * DOM targets:
 *   #themeIcon   — the sun/moon emoji inside the toggle button
 *   #themeLabelEl — "Light Mode" / "Dark Mode" text
 * ─────────────────────────────────────────────────────────────
 */

'use strict';

const ThemeController = (() => {

  const STORAGE_KEY = 'archivist_theme';
  let current = 'light';

  return {

    /** Initialise theme from storage or OS preference */
    init() {
      const saved       = localStorage.getItem(STORAGE_KEY);
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      current = saved || (prefersDark ? 'dark' : 'light');
      this.apply(current);
    },

    /** Flip between light and dark */
    toggle() {
      current = current === 'light' ? 'dark' : 'light';
      this.apply(current);
      localStorage.setItem(STORAGE_KEY, current);
      UIRenderer.showToast(current === 'dark' ? '☾ Dark mode on' : '☀ Light mode on');
    },

    /**
     * Apply a theme to the document and update button labels.
     * @param {string} theme — 'light' | 'dark'
     */
    apply(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      const icon  = document.getElementById('themeIcon');
      const label = document.getElementById('themeLabelEl');
      if (icon)  icon.textContent  = theme === 'dark' ? '☀' : '☾';
      if (label) label.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
    },

    current() { return current; }
  };

})();

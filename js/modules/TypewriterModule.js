/**
 * TypewriterModule.js
 * ─────────────────────────────────────────────────────────────
 * Animates story text character-by-character.
 *
 * Features:
 *   - Variable speed per character (punctuation pauses)
 *   - Inline markdown: *italic* and **bold**
 *   - Double newline → paragraph break
 *   - skip() to instantly render full text
 *   - Blinking cursor element synced to typing state
 * ─────────────────────────────────────────────────────────────
 */

'use strict';

const TypewriterModule = (() => {

  const BASE_SPEED   = 22;   // ms per character
  const PUNCT_PAUSE  = 180;  // extra ms after  .  !  ?
  const COMMA_PAUSE  = 80;   // extra ms after  ,  ;  :

  let timer     = null;
  let onDone    = null;
  let running   = false;

  /** Returns the delay in ms for a given character */
  function charDelay(ch) {
    if ('.!?'.includes(ch))  return BASE_SPEED + PUNCT_PAUSE;
    if (',;:'.includes(ch))  return BASE_SPEED + COMMA_PAUSE;
    if (ch === ' ')           return BASE_SPEED - 6;
    return BASE_SPEED;
  }

  /**
   * Tokenise markdown-lite into a flat array:
   *   { type: 'text'   | 'italic' | 'bold' | 'br', text?: string }
   */
  function tokenize(raw) {
    const tokens = [];
    const parts  = raw.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\n\n)/);
    for (const part of parts) {
      if (!part) continue;
      if (part === '\n\n') {
        tokens.push({ type: 'br' });
      } else if (part.startsWith('**') && part.endsWith('**')) {
        tokens.push({ type: 'bold',   text: part.slice(2, -2) });
      } else if (part.startsWith('*') && part.endsWith('*')) {
        tokens.push({ type: 'italic', text: part.slice(1, -1) });
      } else {
        // Collapse single newlines to spaces
        tokens.push({ type: 'text', text: part.replace(/\n/g, ' ') });
      }
    }
    return tokens;
  }

  /** Convert raw text to HTML (used by skip()) */
  function toHTML(raw) {
    return raw
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g,     '<em>$1</em>')
      .replace(/\n\n/g,            '<br><br>')
      .replace(/\n/g,              ' ');
  }

  function getCursor() {
    return document.getElementById('twCursor');
  }

  return {

    /**
     * Start typewriter animation.
     * @param {HTMLElement} el   — target container
     * @param {string}      text — raw text with optional *md*
     * @param {Function}    done — called when animation completes
     */
    run(el, text, done) {
      this.stop();
      running = true;
      onDone  = done || null;

      const tokens = tokenize(text);
      el.innerHTML = '';

      const cursor = getCursor();
      if (cursor) cursor.classList.remove('hidden');

      let tokIdx     = 0;
      let charIdx    = 0;
      let activeSpan = null;   // current plain-text span

      function tick() {
        if (tokIdx >= tokens.length) {
          running = false;
          if (cursor) cursor.classList.add('hidden');
          if (onDone) onDone();
          return;
        }

        const tok = tokens[tokIdx];

        if (tok.type === 'br') {
          el.appendChild(document.createElement('br'));
          el.appendChild(document.createElement('br'));
          activeSpan = null;
          tokIdx++;
          timer = setTimeout(tick, 80);
          return;
        }

        // For text / italic / bold, build a span and fill it char by char
        if (!activeSpan || activeSpan.dataset.tok !== String(tokIdx)) {
          if (tok.type === 'italic') {
            activeSpan = document.createElement('em');
          } else if (tok.type === 'bold') {
            activeSpan = document.createElement('strong');
          } else {
            activeSpan = document.createElement('span');
          }
          activeSpan.dataset.tok = String(tokIdx);
          el.appendChild(activeSpan);
        }

        const ch = tok.text[charIdx];
        activeSpan.textContent += ch;
        charIdx++;

        if (charIdx >= tok.text.length) {
          tokIdx++;
          charIdx    = 0;
          activeSpan = null;
        }

        timer = setTimeout(tick, charDelay(ch));
      }

      tick();
    },

    /**
     * Instantly render all text (skips the animation).
     */
    skip(el, text) {
      this.stop();
      el.innerHTML = toHTML(text);
      const cursor = getCursor();
      if (cursor) cursor.classList.add('hidden');
      if (onDone) { onDone(); onDone = null; }
      running = false;
    },

    /** Cancel any running animation without firing the done callback */
    stop() {
      if (timer) { clearTimeout(timer); timer = null; }
      running = false;
    },

    isRunning() { return running; },

    /** Expose helpers for external use */
    tokenize,
    toHTML
  };

})();

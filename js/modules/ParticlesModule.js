/**
 * ParticlesModule.js
 * ─────────────────────────────────────────────────────────────
 * Creates atmospheric floating dust particles in the background.
 *
 * Each particle is a tiny <div> with a randomised:
 *   - size (1–3.5 px)
 *   - horizontal start position
 *   - animation duration  (12–32 s)
 *   - animation delay     (offset so they don't all start together)
 *   - horizontal drift    (CSS custom property --drift)
 *   - base opacity
 *
 * The actual float animation is defined in style.css
 * (@keyframes dustFloat on .dust-particle).
 *
 * DOM target: #dustParticles  (a div inside .bg-atmosphere)
 * ─────────────────────────────────────────────────────────────
 */

'use strict';

const ParticlesModule = (() => {

  const PARTICLE_COUNT = 18;

  return {

    init() {
      const container = document.getElementById('dustParticles');
      if (!container) return;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = document.createElement('div');
        p.className = 'dust-particle';

        const size   = 1   + Math.random() * 2.5;
        const left   = Math.random() * 100;
        const dur    = 12  + Math.random() * 20;
        const delay  = -(Math.random() * dur);          // stagger via negative delay
        const drift  = ((Math.random() - 0.5) * 80) + 'px';

        p.style.cssText = [
          `width:${size}px`,
          `height:${size}px`,
          `left:${left}%`,
          `animation-duration:${dur}s`,
          `animation-delay:${delay}s`,
          `--drift:${drift}`,
          `opacity:${(0.1 + Math.random() * 0.3).toFixed(2)}`
        ].join(';');

        container.appendChild(p);
      }
    }
  };

})();

/**
 * StateManager.js
 * ─────────────────────────────────────────────────────────────
 * Manages all runtime state for the story engine:
 *   - Current node position
 *   - Visited nodes list
 *   - Choice history (for end-of-game summary)
 *   - Boolean flags (used to lock/unlock story branches)
 *   - Choice counter
 * ─────────────────────────────────────────────────────────────
 */

'use strict';

const StateManager = (() => {

  /** Returns a fresh default state object */
  const defaultState = () => ({
    currentNode:   'start',
    visitedNodes:  [],          // all node ids the player has seen
    choiceHistory: [],          // [{nodeId, choiceLabel, next}]
    flags:         {},          // e.g. { knowsEastWingClue: true }
    choicesMade:   0,
    startedAt:     Date.now()
  });

  let state = defaultState();

  return {

    /** Reset to the initial blank state */
    reset() {
      state = defaultState();
    },

    /** Return a shallow copy of the current state */
    get() {
      return { ...state, flags: { ...state.flags } };
    },

    /** Navigate to a new node and mark it visited */
    goTo(nodeId) {
      state.currentNode = nodeId;
      if (!state.visitedNodes.includes(nodeId)) {
        state.visitedNodes.push(nodeId);
      }
    },

    /** Set a named boolean flag to true */
    setFlag(flag) {
      if (flag) state.flags[flag] = true;
    },

    /** Check whether a named flag is set */
    hasFlag(flag) {
      return !!state.flags[flag];
    },

    /** Record a player's choice for the journey summary */
    recordChoice(nodeId, choiceLabel, next) {
      state.choiceHistory.push({ nodeId, choiceLabel, next });
      state.choicesMade++;
    },

    /** Total number of nodes in the story graph */
    totalNodes() {
      return Object.keys(STORY_DATA).length;
    },

    /**
     * Returns story progress as a 0–100 integer.
     * Based on unique non-ending nodes visited vs total.
     */
    progressPercent() {
      const endings  = Object.values(STORY_DATA).filter(n => n.ending).length;
      const nonEnding = this.totalNodes() - endings;
      const visited  = state.visitedNodes.filter(id => !STORY_DATA[id]?.ending).length;
      return Math.min(100, Math.round((visited / nonEnding) * 100));
    }
  };

})();

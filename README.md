# 🏛️ The Last Archivist — Interactive Story

> *An Interactive Tale of Shadows & Secrets*

A production-ready, browser-based interactive fiction engine built with **pure HTML, CSS, and JavaScript** — no frameworks, no backend, no AI dependencies.

---

## 🚀 Getting Started

### Option 1 — Open directly in browser
Just double-click `index.html`. The game runs entirely in the browser.

### Option 2 — VS Code Live Server (recommended)
1. Open the project folder in **VS Code**
2. Install the **Live Server** extension (if not already installed)
3. Right-click `index.html` → **Open with Live Server**
4. The game opens at `http://127.0.0.1:5500`

### Option 3 — Any local server
```bash
# Python 3
python -m http.server 5500

# Node.js (npx)
npx serve .
```
Then visit `http://localhost:5500`.

> ⚠️ **Why a server?** The game works fine opened directly as a file (`file://`), but a local server avoids any browser security restrictions on ES modules if you later extend the project.

---

## 📁 Project Structure

```
the-last-archivist/
│
├── index.html              # App shell — all markup & script tags
│
├── app.js                  # Entry point — bootstraps all modules
│
├── css/
│   └── style.css           # Full stylesheet (tokens, themes, layout)
│
└── js/
    ├── data/
    │   └── story.js        # Complete branching story data (STORY_DATA)
    │
    └── modules/
        ├── StateManager.js     # Flags, visited nodes, choice history
        ├── TypewriterModule.js # Char-by-char text animation
        ├── ProgressTracker.js  # Progress bar + chapter label
        ├── ThemeController.js  # Light / dark mode + localStorage
        ├── UIRenderer.js       # All DOM updates (text, choices, endings)
        ├── StoryEngine.js      # Node transitions & game loop
        ├── ParticlesModule.js  # Atmospheric dust particles
        └── KeyboardNav.js      # Keyboard shortcuts
```

---

## 🎮 How to Play

| Action | Control |
|--------|---------|
| Select a choice | Click the button **or** press `1` `2` `3` |
| Skip typewriter animation | Click the text area **or** press `Space` |
| Restart the story | Click **Restart** button **or** press `R` |
| Toggle dark / light mode | Click **Theme** button **or** press `T` |

---

## 📖 The Story

**The Last Archivist** is a gothic mystery set in the Ravenmore Archive — the oldest library in the known world. You are hired to catalog a collection, but quickly discover a missing book, rival collectors, and a conspiracy spanning centuries.

### Three Endings

| Ending | Type | How to reach it |
|--------|------|-----------------|
| 🌅 *The Light That Follows* | **Good** | Trust Nora, gather clues, choose justice |
| 🌑 *The Archive Remembers* | **Dark** | Flee with the book or sell it for gain |
| 🌀 *What Lies Beneath* | **Secret ✦** | Find the vault cipher in the hidden drawer, then return to open the vault |

### Flags & Conditions
Certain choices are **locked** until you've discovered the relevant clue earlier in the story. Locked options show a 🔒 icon. Explore different paths to unlock them.

---

## 🛠️ Extending the Story

### Add a new story node

Open `js/data/story.js` and add a new entry to `STORY_DATA`:

```js
my_new_scene: {
  id: 'my_new_scene',
  scene: 'The Hidden Room',
  icon: '🚪',
  chapter: 'Act II — The Archive',
  text: `You open the door and step inside...`,
  choices: [
    {
      label: 'Pick up the object on the table',
      hint: 'It glints in the lamplight.',
      next: 'another_scene',
      setsFlag: 'hasObject'       // optional: set a flag on this choice
    },
    {
      label: 'A locked path',
      hint: 'Requires the object.',
      next: 'locked_scene',
      condition: 'hasObject',     // only unlocked if flag is set
      lockedHint: 'You need something first.'
    }
  ]
}
```

Then link to it from any existing node's `next` field.

### Add a new ending

```js
ending_my_end: {
  id: 'ending_my_end',
  ending: true,
  endingType: 'good',           // 'good' | 'bad' | 'secret' | 'neutral'
  endingBadge: '🌟',
  endingTitle: 'A New Beginning',
  endingSubtitle: 'Epilogue text shown beneath the title...',
  scene: 'Epilogue', icon: '🌟', chapter: 'Epilogue',
  text: `The final passage of the story...`,
  choices: []
}
```

---

## 🎨 Theming

All colours, fonts, and spacings live in **CSS custom properties** at the top of `css/style.css`. Both light and dark themes are defined there.

Dark mode preference is saved to `localStorage` under the key `archivist_theme`.

---

## ✅ Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). No build step required.

---

## 📄 License

MIT — free to use, modify, and distribute.

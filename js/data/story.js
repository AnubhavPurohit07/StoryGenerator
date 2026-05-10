/**
 * story.js — The Last Archivist
 * ─────────────────────────────────────────────────────────────
 * Complete branching story data as a structured JSON graph.
 *
 * Each node contains:
 *   id          {string}   — unique node identifier
 *   scene       {string}   — display name for the scene label
 *   icon        {string}   — emoji shown next to scene name
 *   chapter     {string}   — chapter label shown in progress bar
 *   text        {string}   — story prose (supports *italic* **bold**)
 *   choices     {Array}    — player options
 *     .label      {string} — button text
 *     .hint       {string} — flavour sub-text shown below label
 *     .next       {string} — id of the next node
 *     .condition  {string} — flag that must be set to unlock
 *     .lockedHint {string} — replacement label when locked
 *     .setsFlag   {string} — flag to set when this choice is taken
 *   ending      {boolean}  — true → triggers ending screen
 *   endingType  {string}   — "good" | "bad" | "secret" | "neutral"
 *   endingBadge {string}   — large emoji shown on ending screen
 *   endingTitle {string}   — heading on ending screen
 *   endingSubtitle {string}— epilogue paragraph on ending screen
 * ─────────────────────────────────────────────────────────────
 */

'use strict';

const STORY_DATA = {

  /* ╔══════════════════════════════╗
     ║      ACT I — THE ARRIVAL     ║
     ╚══════════════════════════════╝ */

  start: {
    id: 'start',
    scene: 'Prologue',
    icon: '🕯️',
    chapter: 'Act I — The Arrival',
    text: `Rain hammers the cobblestones as you stand before the Ravenmore Archive — the oldest library in the known world. Its iron gates hang open like a wound.

You were hired to catalog an estate collection, nothing more. But the letter that brought you here said something strange: *"Come before midnight. The books will not wait."*

The clock in the tower above reads 11:42 PM.`,
    choices: [
      {
        label: 'Step through the iron gates',
        hint: 'Into the dark beyond the lamplight.',
        next: 'enter_gates'
      },
      {
        label: 'Examine the letter once more',
        hint: 'Reread the mysterious summons.',
        next: 'read_letter'
      },
      {
        label: 'Call out into the darkness',
        hint: 'Let whoever is waiting know you have arrived.',
        next: 'call_out'
      }
    ]
  },

  read_letter: {
    id: 'read_letter',
    scene: 'The Summons',
    icon: '📜',
    chapter: 'Act I — The Arrival',
    text: `You unfold the letter, holding it near the gate lamp. The ink is dark, the handwriting precise — almost obsessive in its regularity.

*"The Archive holds what the world has tried to forget. You were chosen not by chance, but by blood. Your grandmother knew the truth. Find the Hollow Index before the others do. Trust no one who smiles at midnight."*

There is no signature. Only a wax seal: a raven clutching a key.

You notice a postscript, nearly invisible: *"The Third Shelf from the floor, in the East Wing — start there."*`,
    choices: [
      {
        label: 'Remember this clue about the East Wing',
        hint: 'You make a mental note of the postscript.',
        next: 'enter_gates',
        setsFlag: 'knowsEastWingClue'
      },
      {
        label: 'Pocket the letter and step inside',
        hint: "Knowledge stored, it's time to act.",
        next: 'enter_gates'
      }
    ]
  },

  call_out: {
    id: 'call_out',
    scene: 'The Greeting',
    icon: '🌧️',
    chapter: 'Act I — The Arrival',
    text: `"Hello?" Your voice is swallowed by the rain.

Then — a flicker of candlelight from a high window. A shape moves behind warped glass. Someone is watching.

A moment later the gates creak wider, as if invisible hands are inviting you in. From somewhere inside the archive, a music box begins to play a waltz — slow, tinkling, deeply out of place.

You have been noticed.`,
    choices: [
      {
        label: "Enter — you've come too far to turn back",
        hint: 'The music draws you forward.',
        next: 'enter_gates',
        setsFlag: 'wasWatched'
      }
    ]
  },

  enter_gates: {
    id: 'enter_gates',
    scene: 'Grand Foyer',
    icon: '🏛️',
    chapter: 'Act I — The Arrival',
    text: `The foyer is cavernous. Thousands of books rise to a ceiling lost in shadow, their spines winking in the light of a single chandelier. The air smells of old paper and something else — cedar, and beneath that, something metallic.

A woman stands by the reception desk. She wears a black coat, silver-streaked hair pinned severely back. Her smile doesn't reach her eyes.

*"You're the new cataloger,"* she says. It is not a question. *"I'm Elara Voss. The Curator."*

She gestures to two doors behind her: one labelled **EAST WING**, one labelled **THE VAULT**.

*"We have a situation,"* she says quietly. *"A book is missing. The most dangerous book ever written."*`,
    choices: [
      {
        label: 'Ask about the missing book',
        hint: 'What could make a book *dangerous*?',
        next: 'ask_about_book'
      },
      {
        label: 'Head toward the East Wing',
        hint: "The letter's clue is fresh in your mind.",
        next: 'east_wing_entrance',
        condition: 'knowsEastWingClue',
        lockedHint: "Something is pulling you toward the East Wing — but you don't know why yet."
      },
      {
        label: 'Ask about the Vault instead',
        hint: 'The labelled door intrigues you more.',
        next: 'ask_vault'
      }
    ]
  },

  ask_about_book: {
    id: 'ask_about_book',
    scene: 'The Curator Speaks',
    icon: '📖',
    chapter: 'Act I — The Arrival',
    text: `Elara's jaw tightens. She glances at the doors, then back at you.

*"The Hollow Index,"* she whispers. *"A manuscript written by the Archive's founder — Aldous Crane — in 1743. He claimed it contained the location of every secret that powerful men had paid to have erased from history. Names. Dates. Proof."*

She pauses.

*"Three collectors know it exists. Two of them are already inside the building. The third — we don't know where she is."*

She presses a brass key into your hand. *"I need someone they won't recognize. Find it before they do. The East Wing is where Crane always worked."*

You close your fingers around the key.`,
    choices: [
      {
        label: 'Accept the mission and head to the East Wing',
        hint: 'Time is running short.',
        next: 'east_wing_entrance',
        setsFlag: 'hasKey'
      },
      {
        label: 'Ask who the two collectors are',
        hint: 'Know your adversaries.',
        next: 'ask_collectors'
      }
    ]
  },

  ask_vault: {
    id: 'ask_vault',
    scene: 'The Vault',
    icon: '🔐',
    chapter: 'Act I — The Arrival',
    text: `*"The Vault,"* Elara says, her voice careful, *"is where books go when they are too volatile to shelve openly. Forbidden histories. Confessions. Maps to things better left unfound."*

She studies your face.

*"You can't go in there. Not yet. Not without Crane's cipher key — which is somewhere in the East Wing."*

She says nothing more, but you notice her hand trembles slightly as she turns away.`,
    choices: [
      {
        label: 'Head to the East Wing to find the cipher',
        hint: 'One step at a time.',
        next: 'east_wing_entrance',
        setsFlag: 'knowsAboutCipher'
      }
    ]
  },

  ask_collectors: {
    id: 'ask_collectors',
    scene: 'The Players',
    icon: '🎭',
    chapter: 'Act I — The Arrival',
    text: `*"The first is Dorian Ashby — he'll look like a gentleman and act like one too, right up until he doesn't."* Her voice carries old contempt. *"He collects secrets for a private government intelligence bureau."*

*"The second calls herself Maren. No last name. She's a dealer of information — sells to the highest bidder. She's been here before, under a different name."*

Elara's eyes harden. *"If either of them finds the Hollow Index before you do, the people named in it will never be brought to justice. And those who tried to expose them will simply... disappear."*

She straightens and nods toward the East Wing. *"Go. Find the book. I'll keep watch here."*`,
    choices: [
      {
        label: 'Head to the East Wing, now warned',
        hint: 'Two enemies. One objective.',
        next: 'east_wing_entrance',
        setsFlag: 'knowsCollectors'
      }
    ]
  },

  /* ╔══════════════════════════════╗
     ║     ACT II — THE ARCHIVE     ║
     ╚══════════════════════════════╝ */

  east_wing_entrance: {
    id: 'east_wing_entrance',
    scene: 'East Wing',
    icon: '📚',
    chapter: 'Act II — The Archive',
    text: `The East Wing is older than the rest. The shelves here are hand-carved oak, thick with dust. The clock in the tower has not been wound in years — it reads 3:17 forever, though it is nearly midnight.

At the far end of the aisle you can see a wooden ladder on rails, and beside it, a reading desk illuminated by a green-shaded lamp. Someone left it burning.

A silhouette disappears around the corner ahead of you.

You are not alone.`,
    choices: [
      {
        label: 'Follow the silhouette',
        hint: 'You need to know who else is here.',
        next: 'follow_silhouette'
      },
      {
        label: 'Check the third shelf from the floor',
        hint: 'The postscript told you where to look.',
        next: 'third_shelf',
        condition: 'knowsEastWingClue',
        lockedHint: "You search the shelves but don't know where to start without the letter's clue."
      },
      {
        label: 'Sit at the reading desk and examine it',
        hint: 'Someone left something here.',
        next: 'reading_desk'
      }
    ]
  },

  follow_silhouette: {
    id: 'follow_silhouette',
    scene: 'The Stranger',
    icon: '👤',
    chapter: 'Act II — The Archive',
    text: `You round the corner and collide with a wall of books — and someone stacking them.

She's young, dressed in archival grey, with the look of someone who has been here for days. She startles badly, dropping a thick folio.

*"You nearly gave me a heart attack,"* she breathes. *"I'm Nora. Nora Crane. Aldous was my ancestor."*

She glances nervously down the aisle. *"I've been looking for the Hollow Index my whole life. Aldous hid the location inside a coded poem — I found half of it."* She holds up a torn page. *"The second half should be in the Index itself. I think I know which shelf—"*

She stops. Somewhere in the archive, a door slams.

*"That's one of them,"* she whispers.`,
    choices: [
      {
        label: 'Trust Nora and offer to help',
        hint: 'An ally in a dark place could be vital.',
        next: 'trust_nora',
        setsFlag: 'trustedNora'
      },
      {
        label: 'Take her torn page before committing to anything',
        hint: 'The clue is more valuable than her loyalty.',
        next: 'take_page'
      },
      {
        label: 'Tell her about Elara Voss',
        hint: 'Maybe they already know each other.',
        next: 'mention_elara'
      }
    ]
  },

  trust_nora: {
    id: 'trust_nora',
    scene: 'An Alliance',
    icon: '🤝',
    chapter: 'Act II — The Archive',
    text: `*"Alright,"* you say. *"Let's find it together."*

Relief floods her face. She shows you the torn page. The poem is in Latin, the handwriting the same as the letter you received:

*"Where the raven lands but cannot fly, where iron meets the paper sky, count three from stone and two from right — the truth is hidden from the light."*

*"Three from stone, two from right,"* Nora murmurs. *"The east wall is stone. That means—"* She moves quickly to the far end of the wing.

You follow. Together you count: third shelf from the stone wall, second column from the right.

Your fingers close on a slim leather-bound volume pressed behind a larger dictionary.`,
    choices: [
      {
        label: 'Pull the leather volume out',
        hint: 'This must be it.',
        next: 'found_index_good'
      }
    ]
  },

  take_page: {
    id: 'take_page',
    scene: 'Broken Trust',
    icon: '📄',
    chapter: 'Act II — The Archive',
    text: `You reach for the torn page with more authority than you intended. Nora pulls back, hurt flashing in her eyes.

*"So you're the same as the rest,"* she says quietly. *"I thought you were different."*

She releases the page. She doesn't follow you as you walk toward the shelves.

You have the clue. But you feel the weight of what you just took — not paper, but trust.`,
    choices: [
      {
        label: 'Use the clue to search the east wall',
        hint: 'Three from stone, two from right.',
        next: 'find_index_alone',
        setsFlag: 'tookPage'
      },
      {
        label: 'Go back and apologize to Nora',
        hint: "It's not too late to do the right thing.",
        next: 'apologize_nora'
      }
    ]
  },

  apologize_nora: {
    id: 'apologize_nora',
    scene: 'Second Chance',
    icon: '💛',
    chapter: 'Act II — The Archive',
    text: `You turn back. Nora is still there, watching you with guarded eyes.

*"I'm sorry,"* you say, holding out the page. *"I don't know why I did that. Here."*

She studies your face for a long moment, then nods slowly. *"Crane blood or not, some things transcend ancestry."*

She takes your hand and leads you to the east wall. Together you count. Third from stone, second from right.`,
    choices: [
      {
        label: 'Reach for the hidden volume',
        hint: 'Trust restored, you search together.',
        next: 'found_index_good',
        setsFlag: 'redeemedSelf'
      }
    ]
  },

  mention_elara: {
    id: 'mention_elara',
    scene: 'Old Wounds',
    icon: '⚠️',
    chapter: 'Act II — The Archive',
    text: `Nora's expression darkens the moment you say the name.

*"Elara Voss,"* she repeats carefully. *"She sent you here."*

She steps back. *"Voss was Crane's student. She was cut out of his will when he discovered she'd been selling access to the Vault. She's not protecting the Archive. She wants the Index for herself — to sell to the highest bidder and retire."*

She looks you in the eye. *"The question is: who do you believe?"*

From somewhere below your feet, you hear footsteps. Then silence.`,
    choices: [
      {
        label: 'Believe Nora — Elara was suspicious from the start',
        hint: "Her smile never reached her eyes.",
        next: 'trust_nora',
        setsFlag: 'suspectedElara'
      },
      {
        label: 'Stay neutral — you need to verify for yourself',
        hint: 'Neither story is proven yet.',
        next: 'reading_desk'
      }
    ]
  },

  reading_desk: {
    id: 'reading_desk',
    scene: 'The Reading Desk',
    icon: '🔍',
    chapter: 'Act II — The Archive',
    text: `The desk holds a scatter of notes in two distinct handwritings. One is methodical: catalog numbers, dates, shelf locations. The other is rushed, desperate:

*"She knows. Voss knows I'm here. The Index must not reach her — burn it if you have to, better lost than weaponized."*

Beneath the notes, a torn page from a Latin poem, and a hand-drawn map of the East Wing with a red circle around one section of shelves: *Third from stone, two from right.*

The lamp flickers. Someone turned off a light at the far end of the aisle.`,
    choices: [
      {
        label: 'Take the map and head to the marked shelf immediately',
        hint: 'No more delays.',
        next: 'find_index_alone',
        setsFlag: 'foundDeskClue'
      },
      {
        label: 'Search the desk more carefully first',
        hint: 'There may be more here.',
        next: 'desk_deeper'
      }
    ]
  },

  desk_deeper: {
    id: 'desk_deeper',
    scene: 'Hidden Drawer',
    icon: '🗝️',
    chapter: 'Act II — The Archive',
    text: `You slide open a hidden drawer beneath the desk's writing surface. Inside: a small brass key on a chain (not the same as the one Elara gave you, if you have it), and a folded note.

The note reads: *"The Vault cipher is the same as Crane's birthday: March 7, 1704. Written backwards: 4071 73 hcraM. But the Vault is not the end — it is only the door."*

You pocket everything. The knowledge feels heavy — and valuable.`,
    choices: [
      {
        label: 'Head to the marked shelf with everything you know',
        hint: 'You are better prepared now.',
        next: 'find_index_alone',
        setsFlag: 'hasVaultCipher'
      }
    ]
  },

  third_shelf: {
    id: 'third_shelf',
    scene: 'The Hidden Volume',
    icon: '🌑',
    chapter: 'Act II — The Archive',
    text: `You go straight to the east wall and count precisely as the postscript instructed. Third shelf from the floor, second column from the right.

Your finger slides along dusty spines. Most are encyclopedias in Latin. But tucked behind a dictionary of theological terms, you feel something thinner — leather-wrapped, no title on the spine.

Your heart hammers as you ease it free. On the inside cover, in the same handwriting as your mysterious letter: *"If you have found this, you are who I hoped. Do not let her have it."*

*Her.*`,
    choices: [
      {
        label: 'Read the first pages of the Hollow Index',
        hint: "You need to know what you're holding.",
        next: 'read_hollow_index'
      },
      {
        label: "Pocket it immediately and find a way out",
        hint: "Don't read it here — it's too dangerous.",
        next: 'escape_early'
      }
    ]
  },

  find_index_alone: {
    id: 'find_index_alone',
    scene: 'Alone at the Shelf',
    icon: '📕',
    chapter: 'Act II — The Archive',
    text: `You follow the map — or the poem, or your memory — to the east wall. Third from stone, second from right.

Your hands tremble slightly as you count the shelves. There — behind a fat dictionary — a thin volume in old leather. No title. No author.

You pull it free. The cover reads, in faded gold leaf: *HOLLOW INDEX — Crane, A. — 1743.*

You are holding it. Whatever comes next, this moment already changed everything.`,
    choices: [
      {
        label: 'Open it and read',
        hint: 'You have come this far.',
        next: 'read_hollow_index'
      },
      {
        label: 'Find somewhere safe to take it',
        hint: 'The collectors are still in the building.',
        next: 'escape_early'
      }
    ]
  },

  found_index_good: {
    id: 'found_index_good',
    scene: 'Found Together',
    icon: '✨',
    chapter: 'Act II — The Archive',
    text: `The slim leather volume comes free with a soft whisper of dust.

Nora's breath catches. She runs her thumb over the gold lettering: *HOLLOW INDEX.*

*"A hundred years my family searched,"* she breathes. She looks at you — gratitude raw and unguarded. *"We should read it here, quickly. Before they find us."*

She opens to the first page. The names begin immediately — dozens of them, some recognizable even now, centuries later: generals, politicians, archivists who were paid to forget.

And then a newer entry. Ink from perhaps thirty years ago, not Crane's hand: *"Elara Voss — purchased silence from three witnesses, 1987."*

Nora looks up at you with wide eyes.`,
    choices: [
      {
        label: 'Take the book to the authorities — expose everything',
        hint: 'This is what justice looks like.',
        next: 'ending_good',
        setsFlag: 'choseJustice'
      },
      {
        label: 'Confront Elara Voss directly, book in hand',
        hint: 'Let her see that you know.',
        next: 'confront_elara'
      }
    ]
  },

  read_hollow_index: {
    id: 'read_hollow_index',
    scene: 'The Truth Unfolds',
    icon: '📰',
    chapter: 'Act II — The Archive',
    text: `The pages are dense with names, dates, payments. You recognize several — politicians who shaped the last century, military men whose decisions killed thousands, archivists who were paid to erase whole chapters of history.

Your eye catches a recent entry, ink fresher than the rest:

*"Elara Voss — Curator, Ravenmore — paid 80,000 marks. Sealed the testimony of three historians, 1987. Collector's note: Willing to suppress again if adequately compensated."*

Elara sent you to find this book.

You are beginning to understand why.

Footsteps approach. Not from one direction — from two.`,
    choices: [
      {
        label: 'Run for the exit with the book',
        hint: 'Get it out of the building at any cost.',
        next: 'escape_with_book'
      },
      {
        label: 'Hide the book and face whoever is coming',
        hint: "You can't outrun two people in a labyrinth.",
        next: 'hide_and_face'
      },
      {
        label: 'Look for Nora — you need an ally',
        hint: "You shouldn't do this alone.",
        next: 'find_nora_late',
        condition: 'trustedNora',
        lockedHint: "You don't know anyone else here who you can trust."
      }
    ]
  },

  escape_early: {
    id: 'escape_early',
    scene: 'The Rush',
    icon: '🏃',
    chapter: 'Act II — The Archive',
    text: `You move fast, tucking the book under your coat. The foyer — you need to reach the foyer and get outside before—

A hand catches your shoulder. Firm. You spin around.

Dorian Ashby: tall, silver-templed, holding a folded document and wearing the relaxed smile of someone who always gets what he wants.

*"I believe that belongs to the historical record,"* he says pleasantly. *"Which means it belongs to us."*

Behind you, you hear another set of footsteps. You are trapped between them.`,
    choices: [
      {
        label: "Bluff: tell him Elara Voss already has the real one",
        hint: 'Sow confusion and slip away.',
        next: 'bluff_ashby'
      },
      {
        label: "Surrender the book — you can't fight both of them",
        hint: 'A tactical retreat.',
        next: 'ending_bad'
      },
      {
        label: 'Run — through the East Wing and out the back',
        hint: 'You know the layout now.',
        next: 'escape_with_book'
      }
    ]
  },

  /* ╔══════════════════════════════╗
     ║    ACT III — THE RECKONING   ║
     ╚══════════════════════════════╝ */

  escape_with_book: {
    id: 'escape_with_book',
    scene: 'The Escape',
    icon: '🌧️',
    chapter: 'Act III — The Reckoning',
    text: `You run.

Down the aisle, past the reading desk, through a narrow passage marked STAFF ONLY. Your shoulder catches a shelf and a cascade of books follows you, buying seconds.

The service entrance opens with the brass key — Elara's key, or the one from the drawer, or desperation alone.

Cold rain. Cobblestones. The street.

You run six blocks before you stop in a doorway, heart slamming, rain soaking through your coat. The book is warm under your arm like a living thing.

Dawn is two hours away. You have the Hollow Index. Now the question is: what do you do with it?`,
    choices: [
      {
        label: 'Contact a journalist — publish everything',
        hint: 'The world deserves to know.',
        next: 'ending_good',
        setsFlag: 'choseJustice'
      },
      {
        label: 'Use the information to your own advantage',
        hint: 'You could be very well paid for this.',
        next: 'ending_bad',
        setsFlag: 'choseGreed'
      },
      {
        label: 'Return to the Archive — there\'s still something you missed',
        hint: 'The Vault. The cipher. The door.',
        next: 'return_to_vault',
        condition: 'hasVaultCipher',
        lockedHint: "Something tells you it's not over — but you don't know what you're looking for."
      }
    ]
  },

  hide_and_face: {
    id: 'hide_and_face',
    scene: 'The Confrontation',
    icon: '⚔️',
    chapter: 'Act III — The Reckoning',
    text: `You slide the Hollow Index behind a loose baseboard panel and step into the aisle with empty hands.

Dorian Ashby comes from the left. Maren comes from the right.

They see each other and pause — rivals, recognizing a familiar adversary.

*"Empty-handed,"* Maren observes, looking at you. *"How disappointing."*

*"They hid it,"* Ashby says flatly. *"They're smarter than we thought."*

You stand very still. This is the moment everything pivots on.`,
    choices: [
      {
        label: 'Tell them both that Elara Voss hired you to steal it for her',
        hint: 'Turn them against a common enemy.',
        next: 'turn_collectors',
        setsFlag: 'exposedElara'
      },
      {
        label: 'Say nothing — let them argue themselves into distraction',
        hint: 'Silence is its own weapon.',
        next: 'silent_escape'
      }
    ]
  },

  turn_collectors: {
    id: 'turn_collectors',
    scene: 'Enemy of my Enemy',
    icon: '🎯',
    chapter: 'Act III — The Reckoning',
    text: `*"You should know,"* you say carefully, *"that Elara Voss hired me as a cover. She plans to blame you both for the theft, take the Index to her buyers, and let you take the consequences."*

Silence.

Maren's eyes narrow. Ashby straightens his cuffs.

*"She always was thorough,"* Maren says quietly.

*"I'll deal with Voss,"* Ashby says. *"You—"* he looks at you, *"—take the book somewhere neither of us can reach it. That's a better outcome than either of us winning."*

It's the most honest thing you've ever heard from a spy.

You retrieve the Index from the panel and walk out.`,
    choices: [
      {
        label: 'Honor the deal — go straight to the authorities',
        hint: 'The right thing, for once.',
        next: 'ending_good',
        setsFlag: 'choseJustice'
      },
      {
        label: 'Keep walking — into the secret behind the vault',
        hint: 'You still have the cipher.',
        next: 'return_to_vault',
        condition: 'hasVaultCipher',
        lockedHint: "There's something more here — but you don't have the key to find it."
      }
    ]
  },

  silent_escape: {
    id: 'silent_escape',
    scene: 'The Long Silence',
    icon: '🌑',
    chapter: 'Act III — The Reckoning',
    text: `You say nothing.

Ashby and Maren begin to circle each other verbally — accusations, counter-accusations, old grievances. You take one careful step back, then another.

The baseboard is two meters away. One. You crouch, retrieve the Index, and back toward the service door.

Neither of them notices until the door clicks shut behind you.

You walk out of the Archive in the rain, and no one follows.`,
    choices: [
      {
        label: 'Disappear with the book — start a new life',
        hint: 'Some secrets protect the person who holds them.',
        next: 'ending_bad',
        setsFlag: 'choseCowardice'
      },
      {
        label: 'Take it to a university archive — make it public permanently',
        hint: 'The best protection is transparency.',
        next: 'ending_good',
        setsFlag: 'choseJustice'
      }
    ]
  },

  bluff_ashby: {
    id: 'bluff_ashby',
    scene: 'The Bluff',
    icon: '🃏',
    chapter: 'Act III — The Reckoning',
    text: `*"You're too late,"* you say with a confidence you don't feel. *"Elara already has a copy. Had it photographed an hour ago. Whatever's in your hand is a decoy."*

Ashby's pleasant expression doesn't crack — but his eyes move. Just for a moment, toward the foyer.

It's enough.

He releases your shoulder and walks quickly toward the front. You hear him call Maren's name.

You run the other direction.`,
    choices: [
      {
        label: 'Escape through the service entrance',
        hint: "Don't stop. Don't look back.",
        next: 'escape_with_book',
        setsFlag: 'bluffedAshby'
      }
    ]
  },

  find_nora_late: {
    id: 'find_nora_late',
    scene: 'Reunion',
    icon: '💛',
    chapter: 'Act III — The Reckoning',
    text: `You find Nora exactly where you left her — or where she chose to wait, watching the aisles with calm certainty.

*"I heard them coming,"* she says. *"I know another way out. Through the annex, down to the canal."*

She takes the Hollow Index from you gently. *"My family spent generations trying to do what you just did in one night."* She looks at the cover, then at you. *"Will you come with me? I know the people who can make this matter."*

You nod. You walk out together, into the rain, into a morning that doesn't know yet what it's about to hold.`,
    choices: [
      {
        label: 'Go with Nora — see this through to the end',
        hint: 'The right ending takes courage.',
        next: 'ending_good',
        setsFlag: 'choseJustice'
      }
    ]
  },

  confront_elara: {
    id: 'confront_elara',
    scene: 'The Curator Revealed',
    icon: '🪞',
    chapter: 'Act III — The Reckoning',
    text: `Elara Voss stands exactly where you left her. She sees the Hollow Index in your hand and does not flinch.

*"You read it,"* she says.

*"Your entry is dated 1987,"* you say.

She is quiet for a moment. Then: *"I was thirty-two. I needed the money. I didn't know what I was covering up until it was too late."*

She looks at the book. *"I hired you because I wanted someone who would do what I couldn't. Get it out. Make it public. I'm too compromised to be believed."*

You search her face. The smile still doesn't reach her eyes. But for the first time, you think that might be grief, not deceit.`,
    choices: [
      {
        label: 'Believe her — take the book to the press together',
        hint: 'Forgiveness is its own kind of courage.',
        next: 'ending_good',
        setsFlag: 'forgivenElara'
      },
      {
        label: "Walk past her — you'll do this without her help",
        hint: 'Trust, once broken, is hard to rebuild.',
        next: 'escape_with_book'
      }
    ]
  },

  return_to_vault: {
    id: 'return_to_vault',
    scene: 'Behind the Vault',
    icon: '🔮',
    chapter: 'Act III — The Reckoning',
    text: `The Vault door opens with the reversed date: *4071 73 hcraM.*

Inside is not what you expected.

Not a room full of dangerous books. A single pedestal. On it, a journal — and beside it, a letter in an envelope sealed with the raven-and-key crest.

The letter is addressed: *"To the one who arrives at midnight, carrying our name."*

Your hands shake as you open it. The handwriting is identical to the letter that brought you here.

*"You are Aldous Crane's last descendant by blood. The Archive was always yours. I have been keeping it alive until you came. The Hollow Index is only the beginning. The real archive is below."*

Below the journal, a hidden panel. Below the panel: stone stairs, leading down into something ancient, impossible, and completely real.`,
    choices: [
      {
        label: 'Descend the stairs — claim your inheritance',
        hint: 'You were always meant to be here.',
        next: 'ending_secret'
      },
      {
        label: 'Seal the Vault and walk away — some doors should stay closed',
        hint: 'Wisdom is knowing what not to open.',
        next: 'ending_good',
        setsFlag: 'choseForgetting'
      }
    ]
  },

  /* ╔══════════════════════════════╗
     ║          ENDINGS             ║
     ╚══════════════════════════════╝ */

  ending_good: {
    id: 'ending_good',
    scene: 'Epilogue',
    icon: '🌅',
    chapter: 'Epilogue',
    ending: true,
    endingType: 'good',
    endingBadge: '🌅',
    endingTitle: 'The Light That Follows',
    endingSubtitle: 'The Hollow Index was published in seven languages within the year. The names within it stood trial in six countries. Three archivists who had been paid to stay silent finally spoke. Elara Voss testified against herself. Nora Crane gave the Ravenmore Archive to the city as a public institution. And you — you received a letter, six months later, in the same handwriting. It said only: "Well done."',
    text: `Dawn breaks over the city as you walk out of the Ravenmore Archive for the last time as a hired hand.

The Hollow Index is no longer in your hands. It is in the right ones now — a university press, a team of historians, a journalist who has been waiting her whole career for something like this.

The names in the book will not stay quiet for much longer.

You stand in the morning light, soaked through, exhausted, and certain of something you haven't felt in years: that what you did tonight mattered. That one night, in an archive full of shadows, you chose to let the light in.

*The books remember everything. Even this.*`,
    choices: []
  },

  ending_bad: {
    id: 'ending_bad',
    scene: 'Epilogue',
    icon: '🌑',
    chapter: 'Epilogue',
    ending: true,
    endingType: 'bad',
    endingBadge: '🌑',
    endingTitle: 'The Archive Remembers',
    endingSubtitle: "They say the Hollow Index was never found. The collectors moved on to other quarry. Elara Voss retired. The names in the book went unpunished, as they always had. And somewhere in a private collection, or in no one's hands at all, a slim leather volume sits in darkness. Waiting. Books are patient things.",
    text: `You walked away. You told yourself it was the only reasonable thing to do. You told yourself there was no guarantee the right people would have believed you, acted on it, changed anything.

You still tell yourself that.

The Hollow Index never appeared. The collectors reported a theft to no one — they had too much to hide. Elara Voss smiled for three more years, then retired to the coast. The names in the book remain protected by silence and money and the simple fact that enough time has passed.

You kept moving. You never cataloged another archive.

And sometimes, late at night, you think you can still smell old paper and rain, and feel the weight of a small book that knew more than you were willing to carry.

*The archive remembers what you put down.*`,
    choices: []
  },

  ending_secret: {
    id: 'ending_secret',
    scene: 'Epilogue — The Hidden Archive',
    icon: '🌀',
    chapter: 'Epilogue — Revelation',
    ending: true,
    endingType: 'secret',
    endingBadge: '🌀',
    endingTitle: 'What Lies Beneath',
    endingSubtitle: 'They found the Archive sealed the next morning. Elara Voss told the collectors there was nothing left to find. They believed her. What lies below the Ravenmore Archive is not written in any public record. Only one person knows. And that person will not write about it. Not yet. Some truths have to wait for the right century.',
    text: `The stairs go down further than you expect.

At the bottom: a chamber the size of a cathedral, carved from living rock, lined wall to wall with books that have no titles, no authors — only dates. The oldest reads: *circa 3000 BCE.*

You understand then. Not a collection. A *continuity.* Someone — something — has been recording human history without permission or recognition for longer than civilization can measure.

And at the center of the room: a desk. A lamp, burning. A journal, open to a fresh page, with a pen laid beside it.

Above the desk, carved in the stone: *"Every archivist in turn. Every truth in time."*

You sit down.

You pick up the pen.

You begin to write.

*The last archivist was never the end of the story.*`,
    choices: []
  }
};

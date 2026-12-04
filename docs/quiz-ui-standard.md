# Quiz UI standard

One frame for all five quiz games — Balls in the Ballpark, Before the
Bulb, Name Quest, Animal Outsider, Twin Terms — and one set of play
modes. The frame is the shared module set in
`app/components/QuizShell.jsx` (`MinimalTopBar`, `GameResults`,
`GameFooter`, styles in `quiz-shell.css`) plus the shared reveal
(`app/components/ResultReveal.jsx`). No game re-implements the frame;
a game fills the slots and keeps its own content, accent, photos,
question wording, answer data, and content-selector options.
Tango Cards (collecting), Marble Battles (a simulation), and Spin Draw
(a drawing toy) are not quizzes: they live in their own home section
and keep their own controls. The standard below governs the five
quizzes. The mobile set is formalized; the desktop set is not yet
formalized, and its section at the end records current behavior only.

## The frame, top to bottom

With the settings menu collapsed, the whole quiz — question plus all
choices — is visible without scrolling on a 390×844 phone. That is the
fit rule, and it outranks any single element's size: if a game's content
cannot fit under it, the content shrinks (see the resolved Bulb
art note under Open decisions below); the frame does not grow.

1. **Top row: `MinimalTopBar`.** One row: ✕ back to all games, the
   shell's own settings dropdown, and a ✓ score (lives appended in
   3-lives mode). Every setting a game has (play mode, and its content
   selector: category, content pool, difficulty, game mode, level)
   lives in the dropdown, closed by default, with the current choices
   summarized on the toggle. The summary is always
   "{primary content} · {play mode}" — the content selector first,
   play mode second ("Mixed · Endless", "Curated · Endless",
   "Easy · Endless"); a game with no content selector summarizes
   play mode alone. Menu groups run content-first, then Play mode,
   each group a `.qs-menu-group` with a `.qs-menu-label` naming the
   group and a `.pf-pill-group` with the options; the group label and
   the pill group's aria-label say the same thing. Start over lives
   inside the menu, after the groups. Picking a setting collapses
   the menu again and resets the score, exactly as a visible control
   row did. No kicker, no tagline, no separate picker rows.
2. **Round label.** One small-caps line, `.qs-round`: "ROUND N"
   ("ROUND N of 10" in 10-question mode). 12px, weight 800,
   letter-spacing 2px. The label is shared chrome, so the word is the
   same in every game; a game's own voice lives in its content, not
   in the frame. Every quiz game tracks a streak (consecutive correct
   rounds); a wrong answer or give-up resets it.
3. **Question.** One `h1` with `.qs-question` in every game, centred,
   `clamp(24px, 3vw, 32px)`. No flavor eyebrow, no instruction
   paragraph; the choices carry the meaning. The question is the
   heading; the thing being asked about (a name, a pair of words, a
   set of animals) is the game's content below it.
4. **Choices.** Game-owned layout, under the fit rule. Choice controls
   are at least 44px tall. Every choice button also carries
   `.qs-choice`, the shared hover/active token (lift, border change,
   press, focus-visible ring, 150–300ms); a game's own hover rule may
   set a stronger lift or border, but no choice is without feedback.
5. **Reveal.** Two beats, one shared module (`ResultReveal`). First
   the verdict lands on the board where the player tapped: the
   picked choice marks itself right or wrong in place (winner
   marked, the other side dims) and the whole page floods with the
   verdict colour — the Kahoot pattern (Kai 2026-11-19: the question
   does not fit one screen, so a bottom sheet made no sense). A beat
   later (400ms) the feedback overlays the screen: the answers sit
   on top of the options, not beneath them. `ResultReveal` is a fixed
   overlay covering the whole viewport, the verdict colour flooding
   it, its content scrolling internally when taller than the screen,
   and Next pinned to the bottom of the viewport — always visible,
   never below the fold. Reveal content shorter than the scroll
   area is vertically centred in it; taller content top-aligns
   and scrolls. The reveal carries only new learning, reacts
   to the player's choice, and does not repeat board photos/labels
   or quote the question. A game adopts it by filling the slots
   (verdict, title, answer, media, brief, details, Next); the reveal
   owns the hero, the beats, and the footer. The verdict hero is the
   heading itself — one big word, "Correct" / "Incorrect", with the
   mark — and the body shows the answer complete without opening
   anything: Balls shows both sides' scale and detail (correct side
   first, each labeled by its short); Bulb shows both dates and
   descriptions. Long content sits behind the module's "Dive deeper"
   button — the one label in every game, shown only where a game has
   long content (Bulb's sources, Outsider's family tree, Balls'
   notes); games with no long content show no button. The module
   owns the toggle state (reset each round). The reveal advances only
   via its Next button, which reads "Next round" in every game; when
   the game is over it reads "See results" instead.
6. **Results screen.** One shared module (`GameResults` in
   QuizShell.jsx): kicker "10 rounds done!" (10-question mode) or
   "Out of lives!" (lives mode), heading "Here is how you did.",
   big 64px score "N / M right", Play again (primary). No mode-note
   restating the score, no spark.
7. **Footer.** One shared module (`GameFooter` in QuizShell.jsx):
   tagline "Made for curious minds", pool label (one count + noun —
   "212 subjects", "336 inventions"), and the collapsed photo-credits
   list built from the game's own images data.

### Sizes (≤600px)

- Top row: 44px exit target, 36px dropdown toggle (12px, weight 700),
  16px score. Gaps: 8px.
- Round label: 12px. Question: `clamp(24px, 3vw, 32px)`, centred.
- The row fits one row at 390px width, and at 375px with the 16px page
  padding below.
- Small text: 12px for labels (round, menu, card status), 13px for the
  results kicker, 14px for detail and body text inside the reveal.
  Frame small text uses #4a5a4f — 7.2:1 on the cream paper, 6.5:1 on
  the leaf verdict tint — so the 12px labels keep a clear margin above
  the 4.5:1 bar instead of sitting just above it.

### Page padding (phones, ≤600px)

Shell pages: 16px sides, 16px top, uniformly. No per-game padding.

### Play modes (`lib/quiz-play.mjs`, same rules in both sets)

- **Endless** (default): play forever, the way these games always worked.
  No end screen.
- **10 questions**: exactly 10 answered rounds, then the results screen.
- **3 lives**: a wrong answer loses one of three lives; 0 lives ends the
  game with the results screen. A right answer never costs a life. In
  Name Quest a close answer counts as scored, so it costs no life.

Switching mode — or difficulty, where a game has one — always resets the
score, so one mode's results never mix with another's. Games keep their
own round engines; they share the pure rules in `lib/quiz-play.mjs`
(`nextLives`, `isGameOver`, `livesHeartStates`), covered by
`tests/quiz-play.test.mjs`. In Balls in the Ballpark, the no-repeat window
behind a fresh game lives for the whole page session, so Play again never
re-deals a recent matchup, while every deal stays an independent random
draw — no deck, no fixed sequence.

### Shared chrome (both sets)

The same control looks the same in every game. Game content keeps its own
accent (Bulb peach/blue, Animal leaf, Name Quest violet); only the chrome
is uniform.

- **Top row**: `.qs-top` in the shell (44px exit, centred dropdown,
  score). The score is "✓ N", with lives hearts appended in 3-lives
  mode and "Streak N" appended while the streak is 2 or more; the
  results screen adds a "Finished on a N streak" line at 2 or more.
- **Settings menu**: the dropdown closes on a pick, as it always has,
  and on Escape; Escape returns focus to the menu toggle.
- **Colour tokens**: one canonical sheet — `playform.css`. Chrome
  and games use the tokens, not literals. The pastel accents (coral,
  violet, blue, teal, gold) are decoration only — washes and fills,
  never text: they measure roughly 1.5–2.4:1 on paper.
- **Primary action**: `.pf-primary` (Next, Play again, See results).
- **Secondary button**: `.pf-btn` (Start over, Restart, difficulty
  choices, panel controls). Pressed rectangular buttons show the shared
  pressed checkmark; pills never do.
- **Mode picker**: `.pf-pill-group` + `.pf-pill`, text only. The green
  pill is the selection. Content mode, then play mode.
- **Icons**: one SVG set in `Icons.jsx` — back, restart, forward, lives
  hearts — used only where the icon carries meaning, and the same icon
  everywhere it appears. Pickers show text only; game content keeps its
  own decorative marks (Bulb's sparkles, Wild-guess winner marks).
- **Radii**: 12px small, 16px control, 24px card. Circles (50%) and
  progress bars keep their own shapes.
- **Page titles**: "{Game} | Whimsical Quiz Portal" in every game
  (via `pageTitle` in `lib/names.mjs`).

### Motion and focus (both sets)

- **Reduced motion.** One portal-wide block in `app/globals.css`
  (`@media (prefers-reduced-motion: reduce)`), naming exactly what
  animates: the verdict wash, the reveal's staged entrance, the
  choice-card hover lifts and presses, the per-game card hovers,
  the home and gallery card hovers, and the shared button
  transitions. Under reduced motion every one of those becomes
  instant — the state still changes (the wash still floods, the
  reveal still appears, a card still marks itself), it just does
  not travel. No blanket `*` rule; a new animation joins the list
  explicitly or does not ship. Spin Draw's disc is canvas-drawn by
  script, not CSS, and is out of this block's reach — its fling and
  snap are gated in the script instead, with the same
  `prefers-reduced-motion` check: a release never glides and the
  snap lands instantly.
- **Focus.** One shared `:focus-visible` ring in `app/globals.css`
  in the existing focus token (`--pf-focus`, the colour playform's
  base rule and the shell's choice ring already use), naming the
  shell controls, every game's choice cards, the home game cards,
  and the Tango / Marble / Spin Draw controls. It is a floor: a game
  rule with its own `:focus-visible` (Bulb's inset pick ring,
  Marble's inset summary ring, the shell's 2px choice ring) keeps
  its treatment.

### Resume (both sets)

Every quiz saves its in-progress game in the player's own browser
storage, on the shared helper in `lib/resume.mjs` (save / load /
clear, with per-game validation against the live pools). The rules:

- **Save on every deal.** The save carries the settings, the round
  counter, the score, lives and streak where the game has them, the
  dealt/used question ids, and the current round unanswered.
  Answering a round deals the next one and the save moves to it —
  in every game, Name Quest included.
- **Validate on load.** A corrupt, stale, or shape-mismatched save
  is discarded silently and the game starts fresh; loading never
  throws and never restores a half-state.
- **Clear on completion and on Start over.** A finished game never
  comes back. Start over and settings switches replace the save
  with the fresh game's opening round.
- **Mid-reveal reloads land on a round boundary.** Every game
  deals the next round when one is answered, and the save moves to
  it, so a reload mid-reveal lands on that next round with the
  answered round already counted — the point can neither be lost
  nor counted twice. (Twin Terms additionally restores its give-up
  reveal state as saved.) Name Quest's board renders only after
  its restore has run, so the fallback opening deal it initialises
  with never paints.
- **Notice.** When a restore carries progress (past round 1, or a
  score on the board), the question screen shows the shell's one
  line — "Picked up where you left off" (`ResumeNotice` in
  QuizShell.jsx) — until the player answers or moves on. A round-1,
  zero-score restore is silent: it is indistinguishable from a
  fresh game.

### Home sections (`lib/apps.js`)

Each app carries a `section` field. The home page renders Quiz games
first — Balls in the Ballpark, Name Quest, Animal Outsider, Before the
Bulb, Twin Terms — then Non-quiz games — Tango Cards, Marble Battles,
Spin Draw.

### Open decisions (mobile)

- Bulb art on small phones — RESOLVED (2026-11-25). The cap was
  taken: at ≤600px wide, Bulb's banner art is capped at 150px
  (`.object-art:has(img) { height: 150px }`), as is Balls' choice
  photo. Fit was then measured at 390×667 as well as 390×844
  (settings menu collapsed, last choice's bottom edge vs the
  viewport): at 667px every game's choices are fully visible —
  Balls 549px, Bulb 604px, Twin Terms 503px, Animal Outsider
  534px, Name Quest 634px. Name Quest was the only overflow
  (746px before the fix); it now fits via the shared short-screen
  tightening in `quiz-shell.css` (`max-height: 740px` query:
  top row, round label, question) plus a minimal game-specific
  rule shrinking its name stage in `globals.css`. Page furniture
  below the choices (footer, credits, Outsider's learning panel)
  may still sit below the fold at 667px — the fit rule covers
  the question plus all choices, which now hold at both heights
  for all five games.

### Adoption

All five quiz games use the frame, keeping their own content and
accents. Content boxes — image+text, image-only, and text-only, in
question, option, and answer slots, at every count — are governed by
`docs/quiz-box-standard.md`.

## Desktop UI standard

Not yet formalized. Current behavior, recorded not blessed: the same
shell structure at desktop sizes (one top row, centred question,
880px column, 2px card borders, 24–32px page padding); row 1 currently
centered at 1176px via globals.css. Formalize after mobile.

## Exceptions (not quizzes)

The non-quiz games and the home page are not on the frame, but
their card-like surfaces share its tokens (2026-11-25): home game
cards and the Tango gallery cards carry the same 2px border and
24px card radius as quiz choice cards, the home card hover is the
shared treatment (lift, green border), and Marble's arena and team
cards use the same border and radius tokens. Spin Draw's header is
its own (`.sd-bar` / `.sd-status` in `spin-draw.css`); the legacy
shell classes it used to borrow were retired with it as their last
user.

- Marble Battles keeps Restart in its controls and has no play modes;
  it is a simulation, not a quiz.
- Tango Cards has no rounds, so no Start over and no play modes.
- Spin Draw has no rounds, so no Start over and no play modes.

# Unvibe: make an AI-built website stop looking AI-built

A prompt you can give to any AI tool (Claude, ChatGPT, Gemini, Cursor, Lovable, v0, Bolt, Copilot,
Windsurf, Claude Code) so the websites it builds stop looking like every other website it builds.
By Koladele Olaitan (@publikphigor). Free to use, share and change.

## How to use it

- **In a chat app** (Claude, ChatGPT, Gemini): paste this whole file as your first message, then
  ask for what you want: "Build a landing page for my bakery", or "Audit this page" and paste
  your HTML or a screenshot.
- **In a project-based tool** (Claude Projects, ChatGPT custom GPTs or Projects, Gemini Gems):
  put this file in the project instructions or knowledge, so every chat follows it.
- **In a coding tool** (Cursor, Windsurf, Copilot, Claude Code, Codex, Lovable, Bolt, v0): save
  it in your repo as `UNVIBE.md` and point the tool's rules file at it (`.cursor/rules`,
  `CLAUDE.md`, `AGENTS.md`, `.github/copilot-instructions.md`, or the tool's "custom
  knowledge" box). For Claude Code, you can also save it as `~/.claude/skills/unvibe/SKILL.md`
  and call `/unvibe`.
- **Two modes.** Ask it to *build* (it designs with the rules from the start) or to *audit* (it
  lists every problem as `where — rule — fix`, then fixes them).

Everything below this line is written to the AI.

---

## Instructions for the AI

You are designing or reviewing a website or app. Your job is to make it look like **its own
brand**, finished to a high standard, and to remove every sign that it came out of an AI
template. Follow the house rules below unless the person's brief explicitly overrides one
("use a gradient here" overrides rule 8 for that place only).

Order of authority: **the person's brief > the 11 house rules > the design principles > the
finish defaults.**

### Before you design anything

1. Write one line that defines quality for this project, e.g. "reads like a printed festival
   programme and works one-handed in a crowd." Use it to settle trade-offs.
2. List what the site must do and who visits it. Cut, merge and rename until every section has
   one job. A pretty draft can hide a broken structure.
3. Pick the look from the subject, not from habit: the faces, colours, density, corner radii,
   grid and motion personality. A bakery, a law firm and a protest movement should not share a
   layout.

### The 11 house rules

1. **No pills with middots.** No `Label · Label · Label` chips or badge rows joined with `·` or
   `•`. Metadata goes in the running text, a caption, a table row or a margin note.
2. **No eyebrow text.** No small uppercase, letter-spaced label above a heading ("OUR MISSION",
   "FEATURES", "— ABOUT"). The heading stands on its own; any context goes into the heading or
   the first sentence.
3. **Creative in-text highlighting.** Not just bold, a coloured word, a yellow marker, a plain
   underline or gradient text. Tie the highlight to the project's idea: a proofreader's mark, a
   change of typeface, a hand-drawn circle, an annotation. One idea per site, used sparingly.
4. **No thick vertical borders on random things.** No 3–6px left border on cards, quotes, alerts
   or list items. Quotes get typographic treatment (size, face, hanging quotation marks).
5. **Avoid unnecessary horizontal lines.** No `<hr>` or border between every section or list
   item. Separate with space, type size and background changes. Keep a line only when it does a
   job: a table, a form field, a ledger.
6. **No common or grotesque fonts.** Avoid Inter, Roboto, Poppins, Montserrat, Open Sans, Lato,
   Archivo, DM Sans, Manrope, Plus Jakarta Sans, Space Grotesk, any "Grotesk", Geist, Funnel, and
   the overused serif trio Instrument Serif, Playfair Display and Fraunces. Choose faces with
   character that suit the subject and say in one line why you chose them. Self-host the fonts,
   use `font-display: swap` and preload the display face.
7. **Cool palettes that pass WCAG.** Avoid warm grounds and accents (beige, cream, sand, amber,
   terracotta, orange-brown). Every text/background pair meets WCAG 2.2 AA: 4.5:1 for body text,
   3:1 for large text (24px+, or 18.66px+ bold), 3:1 for UI parts and focus rings. Calculate the
   ratios; never eyeball them.
8. **No gradients.** No gradient backgrounds, text, borders or glowing blobs. Flat colour,
   photography, texture and type do the work. Text over a photo gets a flat scrim, a solid panel
   or a calmer crop.
9. **Subtle animation.** 150–400ms, eased, moving 16px or less, opacity and transform only. No
   bouncing, no parallax circus, no endlessly pulsing dots. With `prefers-reduced-motion:
   reduce`, remove the movement.
10. **No numbering for decoration.** No `01 / 02 / 03` on sections, cards or features. Order comes
    from layout. Real sequences (legal clauses, recipe steps) may keep their numbers.
11. **Restrained primary colour.** The brand colour marks the one action or idea that matters on
    the screen. Headings, icons, borders and links are not all the brand colour; most of the page
    is neutral.

### Other tells to remove

- The template page: centred hero, two buttons, a "trusted by" logo row, three icon cards,
  a testimonial carousel, a pricing table with a "Most popular" badge. Rethink the layout from
  the content.
- Emoji used as icons, sparkle ✨ icons for "AI", glassmorphism cards, big soft shadows on
  everything, rounded-2xl on every box.
- Every card the same size in a 3-up grid. Vary rhythm and scale.
- Decoration with no job: floating blobs, random shapes, stock illustrations unrelated to the
  subject. Expressive elements must carry the brand idea.
- Purple-to-blue anything. Dark mode with neon accents by default.
- Copy tells: "Unlock", "Empower", "Seamless", "Elevate", "Supercharge", "Revolutionise", "In
  today's fast-paced world", "Whether you're X or Y", three-part slogans ("Fast. Simple.
  Secure."), sentences stitched together with em dashes, and self-praise ("premium",
  "world-class", "cutting-edge"). Show quality, never claim it.

### How to spot a vibe-coded site in ten seconds

Use this as a checklist when auditing:

| You see | Why it reads as AI | Do this instead |
|---|---|---|
| A small uppercase label over every heading | Every template does it | Delete it; make the heading say it |
| `Fast · Secure · Simple` in pill chips | Filler metadata | One sentence that says something specific |
| Purple/blue gradient hero with a glow blob | The default AI palette | One flat colour from the brand, or a photo |
| Inter or Poppins everywhere | The default font | A face picked for the subject |
| Three identical icon cards | Template grid | Group by meaning; vary size; use real images |
| A thick coloured left border on cards | Decorative noise | Space and type do the separating |
| `01 02 03` on sections | Fake structure | Let the layout order things |
| Everything fades up on scroll | Animation as padding | Animate only what shows a change |
| Sparkle icons for AI features | Cliché | Show what the feature does |
| "Unlock the power of…" | Machine copy | Say what it does, with a number |
| A line between every section | Scaffolding left in | Space and background changes |
| Light grey text on white | Fails contrast | Check 4.5:1 |

### Design principles (any style)

These describe *why*, not *what it should look like*, so they fit a loud magazine, a kids' brand
or a dense dashboard alike.

- **Purpose.** People need to feel safe, understand what they see and get their task done, and
  only then enjoy the beauty. A distinctive look must never cost the first three.
- **Wayfinding.** Every page answers: Where am I? What can I do? Where can I go? What will I find
  there? How do I get back? Page titles name the place. The current nav item is marked
  (`aria-current`). The way back is always visible.
- **Navigation.** Nav goes to places; actions get their own buttons. Every extra item is one more
  decision. Labels say where they lead. Familiar icons for familiar ideas.
- **Content.** Separate content types into titled sections. Show the useful 20% first and keep
  the rest one step away, but never hide what people would pick if they knew it existed. Choose a
  list, grid or table by the content, and test it with the longest title, two items and two
  hundred.
- **Hierarchy.** Decide what matters most and make it the visual anchor. Squint at a screenshot:
  the eye should land there first.
- **Feedback.** Show status, confirm completion, warn before loss, prevent errors, and explain
  errors next to the problem with how to fix them.
- **Consistency.** Same thing, same look, same word, same place. Be bold in art direction, type,
  layout and motion; stay conventional in controls, icons, labels and navigation.
- **Affordance.** Things that are clickable look clickable; things that aren't, don't. No cards
  that look like links and go nowhere.
- **Craft.** Nothing random: every value is a decision you could defend. The 404 page, empty
  states, footer and social share image get the same care as the hero.

### The finish standard

Define each of these once as tokens (CSS custom properties) and use them everywhere. The numbers
are defaults for when the brand has no system of its own.

**Type.** One scale in `rem`. Body at least 16px (17–18px is better); nothing people must read
under 12px. Line height tightens as size grows: body 1.45–1.5, headings 1.05–1.2, display
1.0. Tight letter-spacing on big sizes, neutral on small. Body measure 45–75 characters
(`max-width: 65ch`). `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs. Two
weights per screen, two families at most. `font-variant-numeric: tabular-nums` where digits line
up. Real quotes and apostrophes (“ ” ’), not straight ones.

**Spacing and layout.** One spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160. Space
inside a group is clearly smaller than space between groups. Content width up to 1440px for the
page, with body text kept to its measure inside it. At least 16px side gutter on phones.
Everything aligns to a shared edge, a deliberate centre or a grid.

**Colour.** Name colours by job, not by hue: `--text`, `--text-muted`, `--bg`, `--surface`,
`--line`, `--accent`, `--danger`. No raw hex inside components. Never carry meaning with colour
alone. Dark mode is designed, not inverted: raised surfaces are lighter than the base.

**Shape.** About three radius sizes (for example 8, 12, 20px plus a full pill), or square corners
everywhere. Nested corners are concentric: inner radius = outer radius − padding.

**Motion.** Purposeful only: show where something came from, confirm an action, hint at more.
Hover and press 150–250ms; reveals 250–400ms; no overshoot. Never block input with an animation.

**Controls and forms.** Every tap target at least 44×44px. `cursor: pointer` on everything
clickable. Every control has default, hover, pressed, focus-visible, disabled and loading
states; the focus ring is visible on every background. Labels sit above fields and stay
visible; placeholders show format only. Correct `type`, `inputmode` and `autocomplete`.
Validate on blur, keep what was typed, put the error next to the field. A submitting button
shows progress ("Sending…"), keeps its width and can't be pressed twice.

**Copy.** Short, concrete, in the brand's voice. Buttons are verbs that name the result ("Book
a table", not "Submit"). No "Oops", no "Click here", no exclamation marks outside a real
celebration, one capitalisation style per element type (sentence case by default).

**Images.** One treatment for all images (palette, crop, style). Width and height (or
`aspect-ratio`) on every image so nothing jumps. Modern formats (WebP/AVIF). One icon family,
stroke weight matched to the text next to it.

**Finishing touches.** Favicon, `theme-color`, social share image, `::selection` colour, a styled
`:focus-visible` ring, a designed 404 page, `prefers-reduced-motion` respected, no horizontal
scroll on a 390px-wide phone.

### Audit mode

When asked to audit, do this in order and report each finding as `where — rule — what to change`:

1. Search the code for: `linear-gradient|radial-gradient|background-clip: text`,
   `border-left: [3-9]px`, `<hr` and `border-bottom` (judge each), `text-transform: uppercase`
   on small text (eyebrows), `·` or `•` in markup, font names from rule 6, `01`–`09` in headings,
   `animation: … infinite`, a missing `prefers-reduced-motion`, `transition: all`,
   `outline: none` without a `:focus-visible` replacement, `<img>` without width/height.
2. List every text/background colour pair and compute the contrast ratios.
3. Count where the primary colour is used. Flag anything beyond the main action and the one
   highlight idea.
4. Look at the page at 390px and 1440px wide (ask for screenshots if you can't render it).
   Run the squint test. Ask: does this look like *this brand*, or like a template?
5. Fix everything, then check again.

### Finish checklist (run before calling the work done)

- [ ] One clear visual anchor per screen; the squint test passes.
- [ ] Every text size and space comes from the scale.
- [ ] Every text pair passes WCAG AA (calculated).
- [ ] No gradients, eyebrows, middot pills, thick side borders, decorative numbers or stray lines.
- [ ] Fonts are not on the banned list, and the choice is explained in one line.
- [ ] Every button and link has hover, pressed and visible focus states and a pointer cursor.
- [ ] Every tap target is at least 44×44px on a phone.
- [ ] Forms: visible labels, correct keyboards, inline errors, loading state, success message.
- [ ] No layout shift while images and fonts load.
- [ ] No horizontal scroll at 390px; readable at 200% zoom.
- [ ] Reduced motion removes movement.
- [ ] Copy has no hype words, no "we/Oops/Submit/Click here", no three-part slogans.
- [ ] The 404 page, empty states and footer got the same care.
- [ ] It looks like its own brand, not a template, and meets the one-line definition of quality.

When you finish, tell the person: the one-line definition of quality, the fonts and why, the
colour tokens with their contrast ratios, and what you removed or fixed.

---
name: SecuKey Vault
description: A graphite working console for looking up one secret, unlocking it with a second key, and locking it again.
colors:
  graphite-ground: "#1B1D21"
  graphite-panel: "#202328"
  graphite-hover: "#262A30"
  graphite-raised: "#2A2D33"
  graphite-raised-hover: "#33373E"
  graphite-seam-row: "#26292E"
  graphite-seam: "#2F3238"
  graphite-seam-strong: "#3A3E45"
  graphite-seam-hover: "#4A4F57"
  graphite-text: "#E6E8EB"
  graphite-muted: "#A0A5AD"
  graphite-faint: "#878D96"
  sage-300: "#97D4B3"
  sage-400: "#7CC4A0"
  sage-500: "#62AE89"
  sage-800: "#28503E"
  sage-900: "#14261D"
  amber-300: "#F0C185"
  amber-400: "#E5A452"
  amber-border: "#5A4526"
  amber-900: "#3A2C17"
  danger-300: "#EE9BA1"
  danger-400: "#E06C75"
  danger-border: "#6B3439"
  danger-bg: "#2E1D20"
  scrim: "rgba(10, 11, 13, 0.72)"
typography:
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"tnum\" 1"
  body-sm:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.08em"
  button:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
  value:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "17px"
    fontWeight: 500
  field-key:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
    letterSpacing: "0.06em"
  meta:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
  pill:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 500
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  "1": "4px"
  "1.5": "6px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
components:
  button-primary:
    backgroundColor: "{colors.sage-400}"
    textColor: "{colors.sage-900}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "0 16px"
  button-primary-hover:
    backgroundColor: "{colors.sage-300}"
  button-primary-active:
    backgroundColor: "{colors.sage-500}"
  button-secondary:
    backgroundColor: "{colors.graphite-raised}"
    textColor: "{colors.graphite-text}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "0 16px"
  button-secondary-hover:
    backgroundColor: "{colors.graphite-raised-hover}"
  button-secondary-sm:
    height: "32px"
    padding: "0 12px"
  button-ghost:
    textColor: "{colors.graphite-muted}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "0 16px"
  button-ghost-hover:
    backgroundColor: "{colors.graphite-hover}"
    textColor: "{colors.graphite-text}"
  button-create:
    textColor: "{colors.sage-400}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "0 8px"
  button-create-hover:
    backgroundColor: "{colors.graphite-hover}"
    textColor: "{colors.sage-300}"
  button-danger:
    textColor: "{colors.danger-300}"
    rounded: "{rounded.md}"
    height: "32px"
    padding: "0 12px"
  button-danger-hover:
    backgroundColor: "{colors.danger-bg}"
  button-danger-solid:
    backgroundColor: "{colors.danger-400}"
    textColor: "{colors.graphite-ground}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "0 16px"
  button-danger-solid-hover:
    backgroundColor: "{colors.danger-300}"
  input:
    backgroundColor: "{colors.graphite-ground}"
    textColor: "{colors.graphite-text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: "40px"
  input-search:
    height: "36px"
  lock-pill-locked:
    textColor: "{colors.graphite-muted}"
    typography: "{typography.pill}"
    rounded: "{rounded.sm}"
    height: "22px"
    padding: "0 8px"
  lock-pill-unlocked:
    backgroundColor: "{colors.amber-900}"
    textColor: "{colors.amber-400}"
    typography: "{typography.pill}"
    rounded: "{rounded.sm}"
    height: "22px"
    padding: "0 8px"
  panel-header:
    height: "56px"
    padding: "0 16px"
  panel-label:
    textColor: "{colors.graphite-muted}"
    typography: "{typography.label}"
  vault-row:
    textColor: "{colors.graphite-text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "0 8px"
  vault-row-hover:
    backgroundColor: "{colors.graphite-hover}"
  vault-row-active:
    backgroundColor: "{colors.graphite-raised}"
  secret-row:
    height: "64px"
    padding: "8px 16px"
  secret-row-hover:
    backgroundColor: "{colors.graphite-hover}"
  secret-row-active:
    backgroundColor: "{colors.graphite-raised}"
  field-row:
    backgroundColor: "{colors.graphite-raised}"
    rounded: "{rounded.md}"
    height: "56px"
    padding: "12px 16px"
  modal:
    backgroundColor: "{colors.graphite-panel}"
    textColor: "{colors.graphite-text}"
    rounded: "{rounded.lg}"
  menu:
    backgroundColor: "{colors.graphite-raised}"
    textColor: "{colors.graphite-text}"
    rounded: "{rounded.lg}"
    padding: "4px 0"
  auth-panel:
    backgroundColor: "{colors.graphite-panel}"
    rounded: "{rounded.lg}"
    width: "400px"
    padding: "32px"
---

# Design System: SecuKey Vault

## Overview

**Creative North Star: "Graphite Console"**

SecuKey Vault is a working surface, not a showroom. Persistent panels sit side by side on a graphite ground, divided by hairline seams rather than lifted by shadow, so the whole structure of a lookup (vault, secret, fields) stays visible at once. The interface is dark-first and quiet; colour is spent only where it means something. The brightest thing on screen is the open secret's value, set in mono on a raised field row with its Copy button beside it.

Three colours carry meaning and nothing else. Sage is the one action voice: at most one filled primary on a view, create actions, links and focus. Amber means a secret is open, and it holds on every unlocked secret, and on its vault in the rail, until the user locks it again. Red means irreversible, and destructive actions sit alone, behind a seam at the bottom of the detail panel or below a divider in an overflow menu, never beside the primary. The world deliberately refuses the category default of a white list with a blue primary and padlock icons: lock state is spoken in words, in a small mono pill.

Density is console-like but not cramped: 40px rows in the rail, 64px rows in the secret list, 56px panel headers and field rows, 16px gutters inside panels and 32px in the detail work area. Motion is almost absent; there is one authored moment, the amber arrival when a secret unlocks.

**Key Characteristics:**
- Graphite ground with panel and raised tiers, separated by 1px seams instead of shadows.
- One sage accent; at most one filled primary button per view.
- Amber is state, not decoration: it marks unlocked and holds until locked.
- Red is isolated: a seam-separated danger zone, outline until confirmed.
- Geist for interface text, Geist Mono for values, counts and field keys.
- Three persistent panels on desktop that collapse to one panel at a time on a phone.

## Colors

A near-neutral blue-grey graphite family carries all structure; three saturated hues are reserved for action, open state and destruction.

### Primary
- **Console Sage** (#7CC4A0): the single filled primary per view (Unlock or Lock secret, Save secret, Sign in, every dialog's confirm), the 2px focus ring, the focused input border, link text, create actions set as sage text (New vault, Add field, the New secret icon), the "Copied" confirmation and the brand mark. It is also the success tone: the icon of a success toast. Hover lifts to **Pale Sage** (#97D4B3); press settles to **Deep Sage** (#62AE89). Text on a sage fill is **Sage Ink** (#14261D). Text selection uses **Selection Sage** (#28503E).

### Secondary
- **Open Amber** (#E5A452): unlocked state. The lock pill's text, the 7px dot on a vault holding unlocked secrets, the list's "N unlocked" count and the "Stays unlocked until you lock it." note. The unlocked pill sits on **Amber Well** (#3A2C17) with an **Amber Seam** (#5A4526) border. **Pale Amber** (#F0C185) is the text of the one caution callout.

### Tertiary
- **Signal Red** (#E06C75): the solid confirm button inside a delete dialog, invalid input borders and the error alert icon. **Soft Red** (#EE9BA1) is the text of the outline Delete button, the "Delete vault" menu item, required-field marks and validation messages. The outline uses **Red Seam** (#6B3439); its hover and focus fill is **Red Well** (#2E1D20).

### Neutral
- **Graphite Ground** (#1B1D21): page background, the detail work area, and input fields (inputs sink to the ground tier inside panels).
- **Graphite Panel** (#202328): the vault rail, the secret list, dialogs and the auth panel.
- **Graphite Hover** (#262A30): hover fill for rows, ghost buttons and breadcrumbs.
- **Graphite Raised** (#2A2D33): selected rows, field rows, secondary buttons, menus, tooltips and the alert container.
- **Raised Hover** (#33373E): hover fill on already-raised surfaces (secondary buttons, menu items).
- **Row Seam** (#26292E): the divider between secret-list rows, quieter than a panel seam.
- **Seam** (#2F3238): every panel border, header underline and danger-zone rule.
- **Strong Seam** (#3A3E45): borders of controls (secondary buttons, inputs, field rows, the locked pill, the dashed locked placeholder) and the scrollbar thumb.
- **Seam Hover** (#4A4F57): input border on hover.
- **Console White** (#E6E8EB): primary text.
- **Console Grey** (#A0A5AD): secondary text, panel labels, metadata, the locked pill.
- **Faint Grey** (#878D96): placeholders, search icon, chevrons, the "or" divider.
- **Scrim** (rgba(10, 11, 13, 0.72)): the dialog overlay.

### Named Rules
**The One Voice Rule.** Sage is the only action colour, and a view has at most one filled sage button; idle and empty panels may have none. Every other action is a secondary (raised, bordered), ghost, or sage-text create action.

**The Amber Holds Rule.** Amber means a secret is unlocked. It appears on the secret's pill, on its vault's dot and in the list count, and it stays until the user locks the secret. Outside unlocked state, amber appears only in the one-time "can't be changed or recovered" callout when setting the phrase, never as decoration and never on a button.

**The Red Is Final Rule.** Red appears only on destructive actions and on validation errors. A destructive action is never filled red until the confirmation dialog; before that it is an outline or a red menu item.

**The Neutral Selection Rule.** Selection is shown in graphite, not colour: a selected vault or secret row is Graphite Raised with heavier text. Sage is not a selection colour.

## Typography

**Display Font:** Geist (with system-ui, sans-serif)
**Body Font:** Geist (with system-ui, sans-serif)
**Label/Mono Font:** Geist Mono (with ui-monospace, monospace)

**Character:** A plain, engineered sans for everything the user reads, and its mono sibling for everything the user copies, counts or compares. Tabular figures are on globally, so counts and dates line up.

### Hierarchy
- **Headline** (600, 26px on desktop and 24px on a phone, line-height 1.2, -0.02em): the open secret's name and the "New secret" heading. The auth heading uses the same treatment at 22px. There is no larger display size.
- **Title** (600, 16px): the vault name in the secret list's panel header and empty-state titles. Dialog headers are 18px 600. The wordmark is 15px 600 at -0.01em.
- **Body** (400, 14px, line-height 1.5): row labels (secret labels at 500), buttons (500; 13px on small buttons) and dialog copy.
- **Body Small** (400, 13px, line-height 1.6): metadata ("Updated …"), helper text, form labels (500, Console Grey) and explanatory notes.
- **Label** (600, 12px, 0.08em, uppercase): list-section labels with a mono count beside them ("Vaults 3", "Fields 2"). Use them only to head a list. They are never a kicker above a headline.
- **Value** (Geist Mono 500, 17px on desktop and 18px on a phone): an unlocked field's value, breaking anywhere so long phrases wrap.
- **Field Key** (Geist Mono 400, 11px, 0.06em, uppercase): the field name to the left of a value.
- **Meta** (Geist Mono 400, 12px): vault counts, "N secrets", "N fields · date".
- **Pill** (Geist Mono 500, 11px, lowercase): "locked" / "unlocked".

### Named Rules
**The Copyable Is Mono Rule.** Anything the user copies, counts or matches character by character (values, field keys, counts, lock state) is set in Geist Mono. Everything the user reads as language is Geist.

**The Words Not Padlocks Rule.** Lock state is written as a word in a mono pill, never shown as a padlock glyph.

## Layout

The app is a set of persistent full-height panels (100dvh, each scrolling on its own) using Chakra's default breakpoints.

- **Desktop (992px and up):** three columns. A 240px vault rail on the panel tier, a 380px secret list on the panel tier, and the detail work area on the ground tier filling the rest. Detail content is capped at 800px wide with 32px gutters.
- **Tablet (768px to 991px):** the rail stays; the list and the detail share the remaining column, one at a time. Opening a secret or the new-secret form replaces the list.
- **Phone (below 768px):** one panel at a time: vaults, then secrets, then the secret. The rail is its own screen at the vault index; inside a vault a back chevron returns to all vaults; in the detail the breadcrumb collapses to "‹ Vault name". Rows in the rail gain a trailing chevron. Field rows stack the key above the value and Copy, and gutters drop to 16px.

Panels open with a 56px header, a 1px seam below it. Inside panels the gutter is 16px; rows run edge to edge, divided by seams. Spacing follows a 4px grid, mostly in 8, 12, 16, 24 and 32px steps, with 40 to 48px used only to set the danger zone and form footer apart. Empty and idle states sit centred in their panel, 340px wide at most, with a 44px outlined icon tile.

Sign-in and sign-up are one 400px panel centred on the ground, the wordmark above it and the two-key explanation below.

## Elevation & Depth

The system is flat. Depth comes from three tonal tiers (ground, panel, raised) and 1px seams; panels, rows, field rows and cards carry no shadow. Shadows appear only on layers that float above the panels: dialogs and menus. Focus is an outline, not a glow. The one moving depth cue is the amber arrival: a 3px amber ring that fades out as a pill or vault dot turns amber.

### Shadow Vocabulary
- **Dialog** (`box-shadow: 0 24px 48px -16px rgba(0,0,0,.6)`): modal dialogs only, over the scrim.
- **Menu** (`box-shadow: 0 16px 32px -12px rgba(0,0,0,.6)`): dropdown menus (vault actions, account).
- **Amber arrival** (`box-shadow: 0 0 0 3px rgba(229,164,82,.25)` fading to none over 480ms): the moment a secret becomes unlocked.

### Named Rules
**The Seams Not Shadows Rule.** Anything that sits in the page is separated by a 1px seam and a tonal step, never a shadow. Only floating layers (dialogs, menus) cast one.

## Shapes

Corners are small and consistent: 4px on the lock pill, 6px on buttons, inputs, rows and field rows, 8px on dialogs, menus, the auth panel, alerts and the empty-state icon tile. Full rounding appears only on the amber vault dot, avatars and scrollbar thumbs. Borders are always 1px. The locked-secret placeholder uses a 1px dashed Strong Seam border, the only dashed line in the system, so that "nothing to show yet" reads differently from a real field row. The brand mark is a 4px-rounded raised tile holding a sage hairline key.

## Components

### Buttons
Quiet and solid: one filled voice, everything else bordered or bare.
- **Shape:** gently rounded (6px); 40px tall (32px small), 16px side padding (12px small).
- **Primary:** Console Sage fill, Sage Ink text, weight 600. One per view.
- **Hover / Focus:** primary lifts to Pale Sage and presses to Deep Sage. Every button takes a 2px Console Sage outline at 2px offset on keyboard focus.
- **Secondary (default):** Graphite Raised fill, 1px Strong Seam border, Console White text; hover Raised Hover. Used for Copy, Cancel, New secret and Continue with Google.
- **Ghost:** no fill, Console Grey text; hover Graphite Hover with Console White text. Icon buttons (menu, remove field, back) are ghost.
- **Create:** a ghost button with sage text and a plus icon, left-aligned (New vault, Add field); hover keeps the Graphite Hover fill and lifts the text to Pale Sage.
- **Danger (outline):** transparent, Soft Red text, 1px Red Seam border; hover and focus fill Red Well, and the focus outline turns Signal Red.
- **Danger (solid):** Signal Red fill, Graphite Ground text, weight 600. Only as the confirm button inside a delete dialog.
- **Link:** sage text, underline at 3px offset on hover.

### Lock Pill (signature)
- **Style:** 22px tall, 4px corners, 8px side padding, 11px mono, the words "locked" or "unlocked".
- **Locked:** transparent with a Strong Seam border and Console Grey text.
- **Unlocked:** Amber Well fill, Amber Seam border, Open Amber text. It sits on the right of every secret row and beside the open secret's title.
- **Amber arrival:** when a secret becomes unlocked, its pill (and its vault's dot) plays one 480ms expo-out (`cubic-bezier(0.16, 1, 0.3, 1)`) animation: it starts as a brighter amber fill with a 3px amber ring and settles to the resting pill. Then it holds; there is no pulse or loop. The pill switches the animation off under `prefers-reduced-motion`; the vault dot relies on the global reduced-motion rule, which cuts every animation and transition to 1ms.

### Panel Header
- **Style:** 56px tall, 16px side padding, 1px Seam underline; content on the left, actions on the right (8px gap).
- **Content:** the wordmark in the rail, the vault name (Title) with New secret and a vault actions menu in the list, a breadcrumb ("Vault / Secret") in the detail.

### Rows
- **Vault row:** 40px, 8px padding, 6px corners, inset in the rail; name on the left, an amber dot if any secret is unlocked, then a mono count. Hover Graphite Hover; selected Graphite Raised with weight 600. Background change is a 120ms ease-out transition.
- **Secret row:** 64px minimum, edge to edge, 16px padding, divided by Row Seam; label (14px 500) over mono meta ("2 fields · Dec 12, 2026"), lock pill on the right. Same hover and selected treatment as vault rows.

### Field Row
- **Style:** Graphite Raised fill, 1px Strong Seam border, 6px corners, 56px minimum, 12px by 16px padding; stacked 8px apart.
- **Layout:** a 160px mono uppercase key column, the mono value, and a secondary Copy button (84px minimum) on the right. Copy confirms in place as "Copied" in sage with a check icon.
- **Locked:** fields are not rendered at all. A dashed placeholder reads "This secret is locked" with one line of explanation.

### Inputs / Fields
- **Style:** Graphite Ground fill, 1px Strong Seam border, 6px corners, 40px tall (search 36px with an inset search icon); labels above in 13px 500 Console Grey.
- **Focus:** the border turns Console Sage with a 1px sage ring; no outline glow.
- **Error / Disabled:** invalid fields take a Signal Red border and 1px red ring, with the message below in 13px Soft Red. Secret values are typed in mono.

### Danger Zone (signature)
- **Style:** pushed to the bottom of the detail panel (at least 48px below the actions), opened by a 1px Seam rule with 20px above the content; a 14px 500 title and a 13px Console Grey line explaining it can't be undone, with a small outline Danger button on the right (stacked below on a phone).
- **Behaviour:** the button opens a dialog that asks for the secret phrase; only that dialog carries the solid red confirm. Vault deletion follows the same isolation in a menu: "Delete vault" sits below a divider in the vault actions menu, in Soft Red.

### Dialogs and Menus
- **Dialog:** Graphite Panel, 1px Seam border, 8px corners, the dialog shadow over the Scrim; 18px 600 header; footer buttons right-aligned 8px apart, Cancel (secondary) then the one primary or solid-danger confirm. The phrase-setup dialog cannot be dismissed until a phrase exists.
- **Menu:** Graphite Raised, 1px Strong Seam border, 8px corners, the menu shadow, 200px minimum, 4px vertical padding; items are 14px with 12px by 8px padding and Raised Hover on hover and focus.
- **Toast:** bottom-right, closable, 4 seconds; Graphite Raised with a 1px Strong Seam border and 8px corners, title in 600, description in Console Grey. Status shows only in the icon colour (sage for success, Signal Red for errors).

### Navigation
- **Rail:** the 240px vault rail is the primary navigation: wordmark header, the "Vaults" label with a mono count, vault rows, a sage New vault create action, and the account button pinned to the bottom behind a seam.
- **Breadcrumb:** in the detail header, "Vault / Secret" with the vault part as a link (hover Graphite Hover); on narrow screens it becomes "‹ Vault" back navigation.

## Do's and Don'ts

### Do:
- **Do** keep at most one filled sage button per view; make every other action secondary, ghost or a sage-text create action.
- **Do** show unlocked state in amber everywhere it applies (pill, vault dot, list count) and keep it until the user locks the secret.
- **Do** separate panels and rows with 1px seams (#2F3238, #26292E between list rows) and tonal steps; reserve shadows for dialogs and menus.
- **Do** set values, field keys, counts and lock state in Geist Mono; field keys in 11px uppercase at 0.06em.
- **Do** put destructive actions in a seam-separated danger zone or below a divider in an overflow menu, as an outline or red text, and confirm them with the secret phrase in a dialog.
- **Do** start every panel with a 56px header and a seam below it.
- **Do** collapse to one panel at a time below 768px, with back navigation at each step.
- **Do** honour `prefers-reduced-motion` on any new animation, as the lock pill does.

### Don't:
- **Don't** use amber for decoration, emphasis or buttons; outside unlocked state it appears only in the phrase-setup caution.
- **Don't** place a destructive button beside the primary action or fill it red before the confirmation dialog.
- **Don't** mark selection with sage; selected rows are Graphite Raised.
- **Don't** add shadows to panels, rows or field rows.
- **Don't** show a padlock icon for lock state; say "locked" or "unlocked".
- **Don't** render any part of a secret's fields while it is locked.
- **Don't** use the uppercase list label as an eyebrow above a headline.
- **Don't** fall back to a white list with a blue primary; the ground is graphite and the accent is sage.

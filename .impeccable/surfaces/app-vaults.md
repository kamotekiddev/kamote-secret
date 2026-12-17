---
version: 1
slug: "app-vaults"
primary_target: "app/vaults"
related_targets: ["app/sign-in","app/sign-up","components"]
---

# Surface: SecuKey Vault app (vaults, secrets, auth, modals)

Mode: Operate. Audience: individuals storing their own passwords and recovery phrases; quick lookups on laptop and phone (see PRODUCT.md). Task: find vault, find secret, unlock with phrase, copy, lock. Constraints: keep all current functionality and routes; laptop-first, fully usable at 375px. UI library delegated: keep Chakra UI v2, fully re-themed (no stock Chakra look survives).

## Direction contract

THESIS: A graphite working surface of persistent panels where the open secret is the brightest thing on screen and destructive actions sit alone, out of reach. Refuses the category default of a white list with a blue primary and padlock icons.

OWN-WORLD: Graphite ground #1B1D21, panels #202328 / raised #2A2D33, hairline seams #2F3238 instead of shadows. Text #E6E8EB / muted #A0A5AD. One primary accent, sage #7CC4A0 (primary actions, selection bar). State colours only for state: amber #E5A452 = unlocked, red #E06C75 = destructive. Geist for UI, Geist Mono for values, counts, field keys. Panel headers in small caps. Pills for lock state.

STORY: The visitor sees every vault and every secret's lock state at once, knows which secrets are unlocked (amber), opens one, copies a value in one click, and locks it again. Deleting needs a deliberate move into an isolated danger zone.

FIRST VIEWPORT: Desktop: three columns. Left 240px vault rail (SecuKey Vault header, vaults with mono counts and an amber dot when a vault holds unlocked secrets, + New vault, user at bottom). Middle 400px secret list (panel header "Secrets" + New; rows with label, field count, lock pill). Right: the selected secret: title, vault and state line, field rows (key in mono small caps, value in mono, Copy), primary Lock/Unlock in sage, and a separated danger zone at the bottom with Delete. Phone: one panel at a time (vaults → secrets → secret), back links.

FORM: Challenger "Graphite Console" (dealt challenger, competitive), chosen by the user over the assigned Key Board. seed:cbd65153b651fcd0. Signature move: destructive isolation (delete lives only in a hairline-separated danger zone, outline until focused) plus amber holding on every unlocked secret until it is locked.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

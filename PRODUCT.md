# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Individuals storing their own passwords and recovery phrases (seed phrases, bank logins, streaming accounts). They open the app briefly to look one secret up: find the vault, find the secret, unlock it with their phrase, copy the value, lock it again. Lookups happen at a laptop and on a phone (reading a password out to someone, signing in on a TV).

## Product Purpose

A personal vault for secrets. Users group secrets into vaults; each secret is a label plus one or more key/value pairs. Success is a fast, confident lookup: the right secret found and copied in seconds, and the user certain it is locked again afterwards.

## Positioning

Two keys. Signing in (email/password or Google) only gets you into the app; every secret stays encrypted until you enter a separate secret phrase. Someone inside your account still sees only labels and their locked state. Unlocking one secret with the phrase is the product's defining moment.

## Operating Context

- Sign in with email/password or Google (NextAuth).
- First sign-in requires creating the secret phrase (min 8 characters). It cannot be changed or recovered afterwards.
- The phrase is asked again to decrypt, re-encrypt, or delete a secret.
- Vaults can be created, renamed, deleted. Up to 20 secrets per vault (per current copy).
- Quick-lookup sessions, often seconds long; occasional setup sessions to add new secrets.

## Capabilities and Constraints

- Next.js 13 App Router, Prisma (MySQL), NextAuth, React Query, Zustand modals.
- UI library is open: Chakra UI is current but may be replaced in the redesign.
- Product name, wording (including "Encrypt"/"Decrypt"), and copy are open to change.
- Must work laptop-first and be fully usable on a phone.
- Known security issue, out of design scope: secrets are AES-encrypted with the bcrypt hash of the phrase, which is stored on the user record, so the server can decrypt any secret without the phrase. "Unlocked" is only the `isDecrypted` flag, which makes the list API return plaintext; it persists across sessions until the secret is locked again.

## Brand Commitments

None binding. Current name "SecuKey Vault" (repo and Vercel project: kamote-secret) may change.

## Evidence on Hand

No logo, illustrations, testimonials, or user data. No security audits or certifications: never claim encryption standards, audits, or guarantees beyond what the code does (bcrypt-hashed phrase, crypto-js encryption).

## Product Principles

1. Locked is the resting state; unlocked is temporary and always visible as such.
2. A lookup is a few seconds: find, unlock, copy, lock.
3. The phrase is the second key: asking for it must feel deliberate, never like friction.
4. Never show what a secret contains unless it has been unlocked.
5. Never overstate security.

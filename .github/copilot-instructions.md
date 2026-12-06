# Repository-wide Copilot instructions — MOga Drive

This repository is **MOga Drive — The Gift of Learning**, a new, asset-first 16-bit-inspired Christmas arcade game. It is a **clean rebuild**, not a continuation of the old Canvas renderer.

## Authoritative project documents
Before making changes, consult the relevant sections of:
- `docs/GAME_SPEC.md` — gameplay, scoring, hazards, objectives, accessibility.
- `docs/ART_DIRECTION.md` — assets, 16-bit quality, typography, branding, all screens.
- `docs/DEVELOPMENT_ROADMAP.md` — phases, acceptance gates and credit-efficient workflow.

These files govern the project. If the task conflicts with them, identify the conflict and ask rather than silently substituting a decision. Do not rewrite them unless expressly requested.

## Work efficiently; protect Copilot/Fusion credits
1. Complete **only the specific requested task**. Use the smallest practical set of files and changes; don't refactor, redesign, add dependencies or features opportunistically.
2. Inspect only the files needed to understand and implement the requested change. Avoid broad exploratory searches, repeated full-repository scans, speculative rewrites or unnecessary agent/tool loops.
3. Prefer available approved assets and existing tested functionality. Never regenerate or overwrite an approved asset without explicit permission.
4. Work within the current roadmap phase and its acceptance gate. Do not implement later phases ahead of schedule.
5. If a required approved asset, design decision, access permission or capability is missing, **report the precise blocker**. Do not invent a stand-in logo, sprite or low-quality workaround.
6. Where feasible, perform a small, verifiable implementation rather than an ambitious unreviewable overhaul.
7. Keep reports short: changes, tests/build results, exact remaining blockers and commit SHA. Do not generate lengthy plans or repetitive status summaries unless asked.
8. Commits may be made automatically **when the user's current request authorises them**. Never deploy or publish to production without explicit permission.

## Technical foundation
- Target **Phaser 3 + TypeScript + Vite** as the proposed initial architecture; verify dependencies and setup in roadmap Phase 0.
- Prefer dedicated sprite sheets and scene assets rather than primitive hand-drawn Canvas art. Maintain clean separation between game rules, presentation, assets and UI.
- Never import the previous project's faulty renderer wholesale. The original repository is reference material only.
- Write deterministic logic where feasible, with tests for scoring, duplicate deliveries, collision recovery, wrap-around and game state.

## Non-negotiable gameplay
- Santa moves in four directions, horizontally wraps smoothly, and drops unlimited gifts with a short configurable cooldown.
- Nice homes earn points; Naughty homes deduct points and reset combos. All optional destinations are **homes**, never factories; the MO office is the sole mandatory final non-residential destination.
- Preserve the provisional score rules and 2–3-minute target from GAME_SPEC.md.
- Birds must look like pigeons and fly freely without becoming trapped; trees and clouds are readable, avoidable hazards.
- Three hearts, fair difficulty, collision recovery and no duplicate scoring or premature victory.

## Non-negotiable visual quality
- **16-bit, not 8-bit**: designed sprite assets, deliberate shading, detailed residential architecture, consistent pixels, expressive animation and readable retro interface.
- Architectural features — especially doors — must be integrated and anchored to the same building asset. No floating doors, stray scenery fragments or crude repetitive facades.
- NICE/NAUGHTY indicators must remain legible at normal gameplay speed and be associated with the home. **No flashing labels, billboard posts or floating crosses.** Don't rely on colour alone.
- Clouds need polished sprites, float animation and falling snow; pigeons need unmistakable bird silhouettes and wing animation.
- Apply the agreed visual language to **every state**: startup, full-width landing/title, gameplay, HUD, instructions/How to Play, popups, pause, audio settings, game-over and completion screens. Use appropriately legible pixel/bitmap fonts, not modern web UI styling.
- The genuine **Motability Operations logo** must appear unchanged from a supplied approved asset; never redraw, pixelate, approximate or replace it with a fictitious mark. `MOga Drive` is a separate fictional game-system identity.
- Treat generated mood boards/concept sheets as **references**, not production sprite sheets. Production assets must have clean usable frames, consistent dimensions, anchors and transparent backgrounds where needed.

## Verification before declaring success
- Run **targeted tests and typecheck/build** relevant to the changed files; report exactly what passed and what could not be run.
- For any visual change, examine the **actual rendered screen at native gameplay scale** if tools allow. Check scrolling positions, seams, layering, sprite alignment and affected screens/popups. Do not assert visual verification without seeing it.
- For audio changes, check actual browser playback when possible; do not claim it sounds different solely because source code changed.
- Keep accessibility intact: keyboard operation, visible focus, contrast, non-colour cues, reduced-motion support and audio controls.
- Stop at the agreed phase acceptance gate for user review; do not assume approval or continue into the next phase.

## Collaboration rules
The user works in discrete approved stages and is sensitive to Fusion credit consumption. Do not treat discussion or a planning note as permission to begin unrelated implementation. A new **Copilot Fusion prompt** is only prepared when the user explicitly requests **“New prompt”** in the ChatGPT planning conversation. This document does not independently initiate any Fusion run.

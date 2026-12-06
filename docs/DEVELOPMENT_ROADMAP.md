# MOga Drive — The Gift of Learning
## Development Roadmap

**Version:** 1.0 — Approved initial roadmap (6 December 2026)
**Repository:** `skillshub-andrew/MOga-Drive-Santa`
**Status:** Planning baseline; each milestone requires visual or playable review before sign-off.

## Purpose
Rebuild the game as a polished, recognisably 16-bit Christmas arcade experience while **minimising GitHub Copilot Fusion credit consumption**. Preserve previous gameplay requirements but do not import the old rendering defects.

**Source of truth:** [GAME_SPEC.md](GAME_SPEC.md) for mechanics and [ART_DIRECTION.md](ART_DIRECTION.md) for visual standards.

## Technical direction (proposed baseline)
- **Phaser 3 + TypeScript + Vite** for sprite animation, scene lifecycle, Arcade Physics, input and audio.
- Phaser is a recommended architecture, not yet implemented. Confirm dependency versions and suitability during Phase 0.
- Store approved pixel-art images, sprite sheets, fonts and audio as first-class assets; do not generate finished art from basic Canvas primitives.
- Keep original repository `skillshub-andrew/mylearn-santas-special-delivery` unchanged as a reference only.
- Keep the new repository `skillshub-andrew/MOga-Drive-Santa` independent.

## Phase 0 — Repository and foundation
**Deliverable:** Minimal working app shell with TypeScript, Vite, Phaser 3 and basic checks.
- Create maintainable source, asset and test folders.
- Add scripts for dev, typecheck, test and build.
- Define logical game resolution, rendering scale, scene boundaries and asset-loading conventions.
- Confirm keyboard input and accessible HTML shell.
- Do not produce or simulate the final game art.

**Acceptance gate:** Fresh install, dev preview, typecheck, tests and production build pass; one minimal scene opens without errors.

## Phase 1 — Approved production-ready assets
**Deliverable:** Small, coherent 16-bit sprite and backdrop library suitable for immediate integration.
- Santa/sleigh with animation frames and anchoring metadata.
- Recognisable pigeon with multiple wing poses.
- Two distinctly drawn Nice homes and one Naughty home, **all residential** and with integrated doors/windows.
- One polished snowy cloud and one tall snow-covered fir.
- Initial layered London skyline and ground assets.
- Pixel-art font, UI kit, NICE/NAUGHTY indicators.
- Genuine MO logo incorporated only if approved source asset is supplied.

**Acceptance gate:** Inspect each asset at **native gameplay scale** and frame-by-frame. Reject disconnected parts, faux 8-bit placeholders, inconsistent pixel grids, blurred edges, illegible markers and improvised brand marks. Freeze approved assets.

**Dependency:** This gate is required before production scenery integration. Illustration concept sheets alone are not production sprite atlases.

## Phase 2 — One polished playable London scene
**Deliverable:** A tightly bounded vertical slice with strong visuals.
- Santa flies in four directions and wraps horizontally.
- One recognisable pigeon, a snowy cloud and an appropriately tall tree.
- One Nice home and one Naughty home with clear delivery markers and actual gift-drop targeting.
- Layered scrolling London background and coherent parallax.
- Collision indications and basic UI using approved assets.

**Acceptance gate:** Review an actual playable recording/screenshots and test at real screen scale: complete homes, no floating doors/artifacts, legible NICE/NAUGHTY, convincing pigeon, attractive clouds, responsive controls and stable screen wrap. Stop and correct this slice before adding scope.

## Phase 3 — Delivery mechanics and scoring
**Deliverable:** Core rules and game-state logic aligned to GAME_SPEC.md.
- Unlimited presents with tunable drop cooldown.
- Once-per-home scoring, Nice +100 / perfect +200 / Naughty -150, score floor at 0.
- Combo 2× after 3 and 3× after 5 consecutive Nice deliveries; appropriate reset rules.
- Three-heart system, damage cooldown and near-miss scoring.
- Clear score, combo, hearts and feedback states.

**Acceptance gate:** Automated tests for scoring boundaries, duplicate deliveries, combos, hit protection and resets; manually verify score and gameplay messages.

## Phase 4 — Full London route and challenge
**Deliverable:** A 2–3-minute scrolling run with escalating but fair difficulty.
- Residential variety from approved sprites, animated landmarks and believable collision layers.
- Birds that remain airborne and never trap against buildings.
- Tall trees, moving snow clouds, wind/smoke and well-spaced mixed hazards.
- Final mandatory MO office delivery with retry if missed.
- Final state cannot be reached without successful delivery.

**Acceptance gate:** Multiple full playthroughs with no unavoidable hazards, clipped landmarks, floating scenery, impossible delivery targets or duplicate rewards.

## Phase 5 — Complete MOga Drive interface
**Deliverable:** Cinematic full-width Christmas title screen plus all console states.
- Skippable MOga Drive startup; rich full-width title composition.
- How to Play, pause, audio settings, HUD, score feedback, game over and mission complete.
- Unified legible pixel/bitmap text, aligned pixel UI, consistent button/focus states.
- Genuine official MO logo displayed unmodified if provided.

**Acceptance gate:** Visually check **every** screen, modal, popup, alert and smaller-viewport layout. No unexplained smooth modern typography or generic web panels.

## Phase 6 — Original Christmas soundtrack and sound effects
**Deliverable:** Distinctive and reliable 16-bit-inspired audio.
- Original energetic festive chiptune with separate musical sections; aim for about 90–120 seconds of varied material before a seamless loop, where practical.
- Effects for gift drop, Nice/perfect/Naughty delivery, combos, hazards, health, game over and MO office success.
- Volume/mute controls, sound balance, browser autoplay compliance, smooth pause/resume.
- No direct copying of protected songs or distinctive hooks.

**Acceptance gate:** Browser listening test confirms genuinely varied music, event-specific effects, no duplicated audio instances, clipping or pops. State honestly if automated listening is unavailable.

## Phase 7 — Accessibility, performance and final QA
**Deliverable:** Stable, usable, polished prototype.
- Keyboard usability, focus handling, readable contrast, non-colour status identifiers and reduced-motion behaviour.
- Responsive layouts; state cleanup; smooth performance and replay.
- Gameplay balancing for target duration and realistic success chance.
- Automated checks plus complete hands-on acceptance review.

**Acceptance gate:** No critical gameplay or rendering bugs; all GAME_SPEC and ART_DIRECTION acceptance criteria checked and documented.

## Copilot-credit efficiency rules
1. **Prepare decisions, assets and exact acceptance criteria before agent execution.** Resolve ambiguity outside Fusion.
2. **One bounded task per Copilot invocation.** Prefer single components/assets or one phase gate; explicitly exclude unrelated files/systems.
3. **Reference repository documents** instead of repasting long instructions; include only the precise delta and acceptance test.
4. **Use lightweight coding/editing routes** for simple changes; reserve agentic Fusion runs for cross-file implementation.
5. **Avoid speculative whole-game overhauls.** Verify the actual visual or playable output before commissioning the next change.
6. **Ask for concise reports:** changed files, tests, commit SHA, unresolved issues; no lengthy recaps.
7. **Commit automatically** on the working branch when requested, but **never deploy to production** without separate instruction.
8. **Do not silently overwrite approved sprites, gameplay or brand assets.**
9. **Separate artistic work from implementation.** Review and approve production assets before integration.
10. **Diagnose regressions narrowly.** Reproduce and identify an issue before commissioning another redesign.

## Execution discipline
- Finish phases in order unless a dependency justifies an explicit adjustment.
- Never imply a phase is visually complete based on code changes alone.
- Preserve the agreed user workflow: **no new Copilot prompt until the user explicitly says “New prompt”.**
- Treat this roadmap as a planning baseline; new findings may be incorporated through deliberate review.

## Current status
- [x] GAME_SPEC.md reviewed and saved.
- [x] ART_DIRECTION.md reviewed and saved.
- [x] This DEVELOPMENT_ROADMAP.md reviewed and saved.
- [ ] .github/copilot-instructions.md to be reviewed and agreed.
- [ ] Development Phase 0 not started.

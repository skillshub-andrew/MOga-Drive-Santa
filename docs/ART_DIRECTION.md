# MOga Drive — The Gift of Learning
## Art Direction and Visual Acceptance Standard

**Version:** 1.0 — Agreed initial art direction (6 December 2026)  
**Status:** Approved direction; individual production assets require review  
**Companion:** [GAME_SPEC.md](GAME_SPEC.md)

## 1. Creative vision
The game should look and feel like a **professionally art-directed 16-bit-era Christmas arcade adventure**, evoking the craftsmanship of the Sega Mega Drive and Super Nintendo era without copying another game's intellectual property. It is **not** an 8-bit game or a modern website with a pixel font.

- Rich, coherent pixel art with expressive animation, deliberate silhouettes, palette discipline and convincing environments.
- Visually readable at the actual on-screen size and speed of play.
- Full-width, atmospheric snowy London; appealing Christmas warmth against MO's blues.
- All menus and gameplay screens must feel like one fictional game console: **MOga Drive — 16-BIT LEARNING SYSTEM**.

## 2. Asset-first production: non-negotiable
**Do not ask coding tools to invent finished art as procedural Canvas rectangles.**

Use dedicated, reviewable pixel-art sprites and backgrounds. A generated mood board or assembled concept sheet is **reference material only**, not a production-ready sprite atlas.

Before gameplay integration:
1. Produce isolated sprites or actual usable sprite sheets with transparent backgrounds where appropriate.
2. Establish consistent pixel grid, source dimensions, frame sizes, pivot/anchor positions and animation timing.
3. Verify silhouettes, detail and clean boundaries at **native gameplay scale**, not only when enlarged.
4. Review/approve each asset family (Santa, pigeons, houses, clouds, trees, London scenery and UI).
5. Lock approved assets; do not silently redraw or replace them in subsequent development.

Use nearest-neighbour/integer pixel scaling where appropriate; no blurry interpolation, inconsistent pixel density, pasted backgrounds or clipped artefacts.

## 3. Colour and typography
MO brand reference palette:
- Navy `#00006C`
- Blue `#1739E5`
- Aqua `#87EDD2`
- Peach `#FDE9D3`
- Off-white `#F5F5F0`
- White `#FFFFFF`

Introduce carefully selected festive gold, red, warm amber and muted shadow tones where they improve artwork. Colours must remain coherent and adequately contrasted.

**All game-owned text** — startup, title, buttons, HUD, instructions, Naughty/Nice tags, notifications, pause, audio settings, How to Play, game over and completion — uses a consistent purpose-designed legible pixel/bitmap font system and pixel-aligned UI components. Choose licensed/usable fonts and retain license attribution.

Avoid smooth modern web buttons, ordinary CSS cards, glassmorphism, decorative browser-like modal styling and unrelated typefaces. Large titles may have custom letter treatment but must share the design language. Pixel text must remain readable, with sufficient size and contrast; avoid small pseudo-pixel text that becomes illegible. Respect accessibility and responsive layouts.

**Only the genuine official Motability Operations logo is exempt:** display the supplied logo artwork unchanged, with original proportions/colours/clear space. Never invent, redraw, pixelate or distort it. If unavailable, explicitly flag that approved asset is needed; do not substitute a fabricated logo. The fictional MOga Drive identity is separate from the MO brand mark.

## 4. Character sprites and animation
### Santa and sleigh
- Readable, charming character silhouette and distinct face, hat, sleigh, present bag and Christmas details.
- Purpose-designed multi-frame flight, ascent/descent, gift drop, damage/recovery and celebration states.
- Character remains legible against blue sky; consistent frame scale/pivot.
- Magical trail references the MO journey line; no unwanted straight line on screen wrap.

### Pigeons
- Must unambiguously resemble **pigeons**, not aeroplanes: rounded grey body, distinct small head/beak/eye, wing shape, fan tail, subtle iridescent neck accents and small feet as scale permits.
- Consistent multi-frame flapping and optional glide poses.
- Check appearance at actual gameplay size. Animation must not distort silhouettes.

### Trees
- Full fir-tree silhouette with visible branches, layered shaded greens, convincing snow accumulation and subtle sway/snow-shed effects.
- Heights designed to make lower flight paths interesting, without unfair hitboxes.

### Snow clouds
- Rounded, shaded layered pixel forms, not stacked rectangular blobs.
- Gentle drift and bob; multiple snow particle variations and falling-snow loop; more snow during contact.
- Motion must communicate gameplay effects without overwhelming the screen.

## 5. London environment and architecture
Use distinct world layers:
1. Distant London skyline/atmosphere and recognisable landmarks (Elizabeth Tower, London Eye with subtle rotation, Tower Bridge and Westminster).
2. Midground architectural depth.
3. Foreground playable residential street and actual collision hazards.

Parallax must keep scenery spatially coherent. Landmark architecture must be recognisable and complete: Tower Bridge needs two towers plus a connecting roadway; no floating bridge fragments or stray turquoise/white slivers.

**Every optional delivery destination is a home, never a factory.**

Create a curated library of detailed, individually art-directed residential property sprites: Victorian terraces, Georgian/Victorian townhouses, cottages and family homes. Vary rooflines, brickwork, proportions, windows, entrances, chimneys, wreaths, snow drifts and lighting.

**Doors, windows, roofs and architectural details must be intrinsic and anchored to each home asset**; no floating doors, free-standing rectangular overlays, misaligned ground contacts or uniformly repeated facades. Avoid obviously modular buildings unless every join is visually correct.

Snow should accumulate believably on roofs and branches; show warm illuminated windows and festive lights with tasteful animation. Render houses on the correct ground plane; verify across scrolling and wrap offsets. Any sprites with transparent padding or wrong pivots must be fixed before acceptance.

## 6. Naughty and Nice homes
Both categories must look like inviting, believable residences, with different festive personalities:
- **Nice:** warm windows, cheerful decorations, wreaths and sparkling light accents.
- **Naughty:** playful/mischievous decorations and contrasting cues — never imply an industrial building.

For fair play, use **stable, readable NICE / NAUGHTY pixel-art text plus distinct symbols**, visibly associated with the correct home and delivery target. Do not rely on colour or decor alone. No flashing signs, detached billboard posts, floating red crosses or indicators that disappear mid-delivery. Animate surrounding Christmas lights or windows, not the essential classification label.

Home hit targets must visually align with the artwork. Scoring feedback uses consistent arcade particles and bitmap typography.

## 7. Full-width title/launch screen
Replace the earlier split-screen composition with a **purpose-designed cinematic full-width Christmas Arcade Adventure** title screen:
- Snowy panoramic London at night with atmospheric parallax, warm windows and twinkling lights.
- Prominent, well-rendered Santa and sleigh with a subtle magical trail, positioned deliberately in the overall composition.
- Large **THE GIFT OF LEARNING** pixel-art title with visual hierarchy and breathing room.
- Clear **PLAY GAME** primary action; **HOW TO PLAY** and accessible sound controls.
- Fictional **MOga Drive — 16-BIT LEARNING SYSTEM** identity and separate, authentic MO logo.
- No enlarged gameplay screenshot used as the title illustration; no randomly repositioned content.
- Subtle looping animation, controlled effects and readable buttons.

A skippable startup presentation may introduce MOga Drive, but must not unnecessarily delay repeat plays.

## 8. Complete-screen consistency
Apply the same pixel/bitmap UI design system to:
- Startup, title and onboarding/How to Play popup.
- HUD: score, hearts, progress, combo and gift feedback.
- NICE/NAUGHTY signs, damage and near-miss notifications.
- Pause, restart, music/effects volume and settings.
- Game over and mission complete, including result breakdown.

Game-over should feel like a full arcade moment: authentic GAME OVER heading, character animation, clear score breakdown, pixel-art TRY AGAIN / MAIN MENU controls and appropriate audio/animation — not an ordinary web modal.

Create reusable, pixel-aligned button/panel/border/icon components with clear hover, keyboard focus, active and disabled states. Do not exempt popups from quality standards.

## 9. Motion, rendering and QA
- Stable logical resolution and consistent pixel scaling; avoid texture bleeding, subpixel blur, seams, partial scenery and floating artefacts.
- Use sprite animation sheets and deliberate timing rather than merely shaking static primitives.
- Keep animations responsive to gameplay and support reduced-motion preferences.
- Correctly position colliders relative to visible shapes; decorative background objects are not hazards.
- Test actual screenshots/video at intended gameplay scale, across playfield offsets and viewport sizes.
- Check pigeon recognition, architectural integration, cloud quality, marker readability while moving, logo fidelity, every popup and all completion/failure states.

**Acceptance gate:** Do not describe this as a finished 16-bit visual overhaul unless approved native-size art assets have been integrated and the actual playable build has been visually checked against references. State any unverified or missing assets frankly.

## 10. Required asset inventory (first release)
- Santa and sleigh: usable animation sprite sheet with metadata.
- Pigeon: multi-frame flight sheet with metadata.
- Two distinct Nice residential homes and one Naughty residential home (expand library later).
- One polished animated cloud and one tall snowy tree.
- London landmark/background layers and aligned ground layer.
- Pixel UI font and a coordinated collection of buttons, icons, panels and indicators.
- Approved official MO logo asset supplied separately and unchanged.

**Boundary:** This document governs appearance and animation, not game rules. See GAME_SPEC.md for gameplay and DEVELOPMENT_ROADMAP.md (to follow) for implementation phases.

# MOga Drive — The Gift of Learning
## Game Specification

**Version:** 0.2 — Approved starting specification (6 December 2026)  
**Repository:** skillshub-andrew/MOga-Drive-Santa  
**Status:** Initial gameplay specification; values subject to playtesting

## 1. Overview and objectives
A festive 16-bit-inspired side-scrolling London arcade game under the fictional **MOga Drive — 16-BIT LEARNING SYSTEM** identity. Santa must reach the Motability Operations (MO) office and deliver the **Gift of Learning**. Along the way, optional deliveries to **Nice homes** earn points; deliveries to **Naughty homes** deduct points. Sessions should be welcoming, responsive, fair and engaging.

**Target run length:** approximately **2–3 minutes** for a successful London run.

## 2. Controls and movement
- Fly Santa and sleigh in four directions (up, down, left, right).
- Wrap horizontally: exit completely at one edge and re-enter at the opposite edge, preserving vertical position and normal scrolling.
- Keep Santa within vertical playfield bounds. Re-entry must avoid snapping, trail lines across the screen, immediate unavoidable collision and scoring/progression resets.
- Santa leaves a magical trail inspired by MO's journey line.

## 3. Presents and deliveries
- Presents are **unlimited**, but there is a short, tunable cooldown between drops to reward timing and prevent spamming.
- Dropped gifts fall naturally; collision with clearly designated delivery zones determines success.
- Each Nice destination rewards only once. Misses do not end the run. Feedback must show whether a delivery succeeded.
- All optional delivery buildings must be **recognisable residential homes**: Victorian terraces, London townhouses, cottages, family homes. No factory, warehouse or commercial facades.
- Nice homes yield points. Naughty homes deduct points and reset the combo, but do not remove hearts.
- Identification must be stable and legible at gameplay speed through explicit NICE/NAUGHTY markers plus non-colour cues; no flashing signs, floating crosses or detached billboards.
- The MO office is the **only non-residential delivery destination**, the final mandatory objective, with the genuine MO logo used unchanged if supplied.
- Reaching the end without delivering to MO is not success; provide a fair retry opportunity. Award the office bonus only once.

## 4. Scoring (provisional)
| Event | Base points |
|---|---:|
| Nice home delivery | +100 |
| Perfect Nice home delivery | +200 |
| Naughty home delivery | −150 |
| Near miss | +25 |
| Final MO office delivery | +500 |
| Remaining heart on completion | +100 each |

- Score floor: 0.
- Three consecutive Nice deliveries activate a 2× combo multiplier; five activate 3×.
- Missed deliveries, Naughty deliveries and damaging collisions break combos.
- Show active multiplier, point changes and a clear final breakdown.
- Point values, combo thresholds and drop cooldown may be tuned after playtesting.

## 5. Hazards
- **Pigeons:** recognisable, animated, varied speeds/heights/patterns; airborne, do not trap or freeze against foreground buildings, naturally enter and exit the playfield.
- **Trees:** varied tall snow-covered firs that reach ordinary lower flight paths; believable collision shapes, subtle movement and snow shedding on contact.
- **Snow clouds:** layered animated sprites with horizontal drift, vertical bob and falling snow; may temporarily impede movement or visibility. Clear interaction feedback.
- **Other hazards:** chimney smoke, rooftop aerials, wind gusts and falling rooftop snow, when fair and readable.
- All hazards must be avoidable with responsive controls. No unavoidable spawns, opaque hitboxes or impossible combinations.

## 6. Health and difficulty
- Santa starts with three hearts; damaging collisions remove one heart.
- On damage, provide visible/audible feedback and a brief recovery/invulnerability period to prevent rapid repeated loss.
- Run ends at zero hearts. Naughty delivery penalties affect score, not health.
- Difficulty increases from an accessible opening through varied middle challenges to a more demanding final approach; ensure a fair path at every stage.

## 7. World and progression
- Festive, recognisable London. Key landmarks: Elizabeth Tower/Big Ben, rotating London Eye, Tower Bridge and Westminster.
- Layered horizontal scrolling/parallax; distinguish decorative background from collidable foreground.
- Present deliveries do not reset world progress or duplicate upon screen wrap.
- Clearly signal the MO office on final approach and celebrate successful delivery.

## 8. Game states and interface
- MOga Drive startup, title/launch, How to Play, active gameplay, pause/resume, audio settings, game over, mission completion, restart and main menu.
- HUD: score, hearts, delivery progress, combo and route progress where useful.
- Explain controls, Naughty/Nice distinction, hazards, hearts and mandatory MO delivery in How to Play.
- Game over and completion show score and relevant breakdown.
- Every game screen, modal, popup and overlay must follow the same 16-bit interface language, defined in ART_DIRECTION.md.

## 9. Sound
- Original festive 16-bit-inspired Christmas soundtrack with energetic retro melodies, bass, drums and sleigh-bell effects; varied structure targeted around 90–120 seconds before seamless loop where practical.
- Do not reproduce copyrighted melodies or recordings.
- Sound cues for start, drop, Nice/perfect/Naughty, combos, near miss, damage, snow, game over and final delivery.
- Respect mute and volume settings, browser audio restrictions, pause/resume and clean playback.

## 10. Accessibility and stability
- Full keyboard operation, visible focus, clear instructions and contrast.
- NICE/NAUGHTY distinguishable without colour; no essential information via sound only.
- Reduced-motion support; pause appropriately on focus loss where suitable.
- Smooth performance, cleanup of off-screen objects, deterministic scoring, consistent restart/replay.
- Validate core mechanics with automated tests and actual playable reviews.

## 11. Initial acceptance checklist
- [ ] A typical successful run takes roughly 2–3 minutes.
- [ ] Four-direction flight and clean horizontal wrap-around work.
- [ ] Unlimited gifts are subject to a short drop cooldown.
- [ ] Nice/Perfect/Naughty deliveries update score correctly; score never below zero.
- [ ] Each eligible home rewards at most once; combos behave as described.
- [ ] All optional destinations visibly read as homes, never factories.
- [ ] Birds cannot become trapped; trees and clouds provide fair hazards.
- [ ] Three hearts, recovery period, fair increasing difficulty and game-over state work.
- [ ] Final MO delivery is mandatory and only scores once.
- [ ] Every screen and popup meets the approved art/UI direction.
- [ ] Audio and accessibility controls function.

**Scope boundary:** Detailed sprites, animation, typography, scene composition, MO asset handling and visual QA belong in `docs/ART_DIRECTION.md`. Technical architecture and milestones belong in `docs/DEVELOPMENT_ROADMAP.md`.

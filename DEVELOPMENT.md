# MOga Drive — Phase 0 Development Guide

## Quick Start

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```

The game will be available at `http://localhost:5173`

### Verification Commands

Run all verification steps:
```bash
npm run typecheck    # TypeScript type checking
npm test             # Run Vitest suite
npm run build        # Production build
```

## Project Structure

### Core Game Files
- **src/main.ts** — Game initialization and Phaser configuration
- **src/scenes/BootScene.ts** — Asset loading and scene bootstrap
- **src/scenes/MainGameScene.ts** — Main gameplay scene with input handling
- **src/input/GameInputManager.ts** — Keyboard input handling (Arrow Keys + WASD)
- **src/config/GameConfig.ts** — Configuration constants (deprecated, use constants.ts)
- **src/constants.ts** — Centralized game constants

### Configuration Files
- **index.html** — Main entry point with game container
- **vite.config.ts** — Vite build configuration
- **vitest.config.ts** — Vitest testing configuration
- **tsconfig.json** — TypeScript configuration
- **.gitignore** — Git ignore rules

### Tests
- **tests/game.test.ts** — Configuration and feature tests

## Game Features (Phase 0)

### Display
- **Resolution:** 960 × 540 (16:9 widescreen)
- **Scaling:** Responsive FIT mode preserving aspect ratio
- **Rendering:** Pixel-perfect (pixelArt enabled, antialiasing disabled)

### Input System
- **Arrow Keys:** UP, DOWN, LEFT, RIGHT movement detection
- **WASD Keys:** W, A, S, D alternative controls
- **Pause Control:** Press P to pause/resume
- **Status Display:** Shows active keys on screen

### Physics
- **Engine:** Arcade Physics
- **Gravity:** Disabled (x: 0, y: 0)
- **Debug Mode:** Off

### Test Coverage
- Game configuration validation
- Scene structure verification
- Input manager functionality
- Control feature availability
- Game constant definitions

## Development Workflow

### Making Changes
1. Edit TypeScript files in `src/`
2. Save files (auto-reload in dev server)
3. TypeScript errors will appear in console
4. Test changes: `npm run typecheck && npm test`

### Adding New Scenes
1. Create new file in `src/scenes/`
2. Import in `src/main.ts`
3. Add to scenes array in game config
4. Update GAME_CONSTANTS in `src/constants.ts`

### Adding New Input
1. Add handler to `src/input/GameInputManager.ts`
2. Update `setupKeyboardInput()` and `getActiveKeys()`
3. Add tests in `tests/game.test.ts`

## Browser Testing

### Local Testing (GitHub Codespaces)
1. Run: `npm run dev`
2. Click the forwarded port notification (5173)
3. Test keyboard controls in the game window

### Expected Behavior
- Blue, red, and green test shapes render on screen
- Cyan background covers entire game area
- Input status updates when keys are pressed
- Pressing P toggles PAUSED overlay
- Game resizes responsively while maintaining aspect ratio

## Build & Deployment

### Production Build
```bash
npm run build
```
Outputs optimized files to `dist/`

### Preview Production Build
```bash
npm run preview
```

## Troubleshooting

### "Cannot find module" errors
- Run `npm install`
- Check import paths use `.ts` extension

### TypeScript errors
- Run `npm run typecheck` to see full details
- Check tsconfig.json has correct paths

### Tests failing
- Run `npm test` to see detailed output
- Ensure mock scenes are properly created

### Build issues
- Delete `dist/` and `node_modules/.vite`
- Run `npm run build` again

## Next Steps (Phase 1+)

After Phase 0 approval:
- Add sprite loading and animation
- Implement game logic (scoring, hazards)
- Create scene transitions
- Add audio system
- Build UI elements

## Resources

- [Phaser 3 Documentation](https://photonstorm.github.io/phaser3-docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev/)
- [Vitest Documentation](https://vitest.dev/)

## Notes for Contributors

- Phase 0 is technical foundation only
- Do not add game sprites or assets yet
- Keep architecture minimal and focused
- Write tests for new functionality
- Follow existing code style (no unnecessary comments)

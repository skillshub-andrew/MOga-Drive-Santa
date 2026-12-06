# MOga Drive — The Gift of Learning

A festive 16-bit-inspired side-scrolling London arcade game built with Phaser 3, TypeScript, and Vite.

## Project Structure

```
src/
  ├── main.ts              # Game entry point and configuration
  ├── scenes/              # Game scenes
  │   ├── BootScene.ts     # Initial loading scene
  │   └── MainGameScene.ts # Main gameplay scene
  ├── input/               # Input handling
  │   └── GameInputManager.ts
  └── config/              # Configuration constants
      └── GameConfig.ts

tests/                      # Test files
  └── game.test.ts         # Basic game configuration tests

docs/                       # Documentation
  └── GAME_SPEC.md         # Approved game specification

index.html                  # Main HTML entry point
vite.config.ts             # Vite configuration
vitest.config.ts           # Vitest configuration
tsconfig.json              # TypeScript configuration
```

## Development

### Setup

```bash
npm install
```

### Development Server

Start the development server on port 5173:

```bash
npm run dev
```

The game will be available at `http://localhost:5173`

### Building

Build the project for production:

```bash
npm run build
```

### Type Checking

Run TypeScript type checking:

```bash
npm run typecheck
```

### Testing

Run tests with Vitest:

```bash
npm test
```

Run tests with UI:

```bash
npm run test:ui
```

## Game Features (Phase 0)

- **Game Resolution:** 960 × 540 (16:9 aspect ratio)
- **Responsive Scaling:** FIT mode with aspect ratio preservation
- **Pixel-Perfect Rendering:** Disabled antialiasing for crisp pixel art
- **Keyboard Input:** Arrow keys and WASD for movement detection
- **Pause/Resume:** Press P to pause and resume gameplay
- **Physics:** Arcade physics engine with zero gravity default

## Controls

- **Arrow Keys** or **WASD:** Detect movement input
- **P:** Pause/Resume the game

## Technical Stack

- **Game Framework:** Phaser 3
- **Language:** TypeScript
- **Build Tool:** Vite
- **Testing:** Vitest
- **Physics:** Arcade Physics (Phaser built-in)

## Phase 0 Notes

This is the technical foundation phase with:
- Minimal Phaser game scene using simple temporary shapes
- Basic keyboard input detection
- Working pause/resume functionality
- Automated test verifying game configuration
- No gameplay mechanics, assets, or production content

Future phases will implement:
- Santa character sprite and animation
- Building delivery zones
- Scoring system
- Hazards (pigeons, trees, clouds)
- Audio and visual effects
- Complete gameplay mechanics

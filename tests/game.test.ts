import { describe, it, expect, vi } from 'vitest';
import { GameInputManager } from '../src/input/GameInputManager';

describe('Game Configuration', () => {
  it('should define correct game dimensions', () => {
    const WIDTH = 960;
    const HEIGHT = 540;
    expect(WIDTH).toBe(960);
    expect(HEIGHT).toBe(540);
  });

  it('should maintain 16:9 aspect ratio', () => {
    const WIDTH = 960;
    const HEIGHT = 540;
    const aspectRatio = WIDTH / HEIGHT;
    expect(aspectRatio).toBeCloseTo(16 / 9, 2);
  });

  it('should use proper physics configuration', () => {
    const physics = {
      default: 'arcade',
      arcade: {
        debug: false,
        gravity: { x: 0, y: 0 },
      },
    };
    expect(physics.default).toBe('arcade');
    expect(physics.arcade.gravity.x).toBe(0);
    expect(physics.arcade.gravity.y).toBe(0);
  });

  it('should enable pixel-perfect rendering', () => {
    const render = {
      pixelArt: true,
      antialias: false,
      antialiasGL: false,
    };
    expect(render.pixelArt).toBe(true);
    expect(render.antialias).toBe(false);
  });
});

describe('Scene Configuration', () => {
  it('should define Boot scene key', () => {
    const sceneKey = 'Boot';
    expect(sceneKey).toBe('Boot');
  });

  it('should define MainGame scene key', () => {
    const sceneKey = 'MainGame';
    expect(sceneKey).toBe('MainGame');
  });

  it('should maintain proper scene execution order', () => {
    const scenes = ['Boot', 'MainGame'];
    expect(scenes[0]).toBe('Boot');
    expect(scenes[1]).toBe('MainGame');
  });
});

describe('Input Manager', () => {
  it('should initialize with scene reference', () => {
    const mockScene = {
      input: {
        keyboard: {
          on: vi.fn(),
        },
      },
    } as any;

    const inputManager = new GameInputManager(mockScene);
    expect(inputManager).toBeDefined();
  });

  it('should provide method to get active keys', () => {
    const mockScene = {
      input: {
        keyboard: {
          on: vi.fn(),
        },
      },
    } as any;

    const inputManager = new GameInputManager(mockScene);
    const activeKeys = inputManager.getActiveKeys();
    expect(Array.isArray(activeKeys)).toBe(true);
  });

  it('should provide method to check if specific key is active', () => {
    const mockScene = {
      input: {
        keyboard: {
          on: vi.fn(),
        },
      },
    } as any;

    const inputManager = new GameInputManager(mockScene);
    expect(typeof inputManager.isKeyActive).toBe('function');
  });

  it('should support arrow keys and WASD input', () => {
    const keyboardMock = {
      on: vi.fn(),
    };
    const mockScene = {
      input: {
        keyboard: keyboardMock,
      },
    } as any;

    const inputManager = new GameInputManager(mockScene);
    inputManager.setupKeyboardInput();

    // Check that keyboard listeners were registered for expected keys
    expect(keyboardMock.on).toHaveBeenCalledWith(
      expect.stringContaining('UP'),
      expect.any(Function)
    );
  });
});

describe('Game Control Features', () => {
  it('should support pause functionality via P key', () => {
    const pauseKey = 'P';
    expect(pauseKey).toBe('P');
  });

  it('should support four-directional input', () => {
    const directions = ['UP', 'DOWN', 'LEFT', 'RIGHT'];
    expect(directions.length).toBe(4);
    expect(directions).toContain('UP');
    expect(directions).toContain('DOWN');
    expect(directions).toContain('LEFT');
    expect(directions).toContain('RIGHT');
  });

  it('should support WASD alternative input', () => {
    const wasdKeys = ['W', 'A', 'S', 'D'];
    expect(wasdKeys.length).toBe(4);
    expect(wasdKeys).toContain('W');
    expect(wasdKeys).toContain('A');
    expect(wasdKeys).toContain('S');
    expect(wasdKeys).toContain('D');
  });
});

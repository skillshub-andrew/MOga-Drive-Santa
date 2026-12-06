import Phaser from 'phaser';

export class GameInputManager {
  private scene: Phaser.Scene;
  private activeKeys: Set<string> = new Set();

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  setupKeyboardInput() {
    const keyboard = this.scene.input.keyboard;
    if (!keyboard) return;

    // Arrow keys
    keyboard.on('keydown-UP', () => this.activeKeys.add('UP'));
    keyboard.on('keyup-UP', () => this.activeKeys.delete('UP'));

    keyboard.on('keydown-DOWN', () => this.activeKeys.add('DOWN'));
    keyboard.on('keyup-DOWN', () => this.activeKeys.delete('DOWN'));

    keyboard.on('keydown-LEFT', () => this.activeKeys.add('LEFT'));
    keyboard.on('keyup-LEFT', () => this.activeKeys.delete('LEFT'));

    keyboard.on('keydown-RIGHT', () => this.activeKeys.add('RIGHT'));
    keyboard.on('keyup-RIGHT', () => this.activeKeys.delete('RIGHT'));

    // WASD keys
    keyboard.on('keydown-W', () => this.activeKeys.add('W'));
    keyboard.on('keyup-W', () => this.activeKeys.delete('W'));

    keyboard.on('keydown-A', () => this.activeKeys.add('A'));
    keyboard.on('keyup-A', () => this.activeKeys.delete('A'));

    keyboard.on('keydown-S', () => this.activeKeys.add('S'));
    keyboard.on('keyup-S', () => this.activeKeys.delete('S'));

    keyboard.on('keydown-D', () => this.activeKeys.add('D'));
    keyboard.on('keyup-D', () => this.activeKeys.delete('D'));
  }

  update() {
    // Input updates handled by event listeners
  }

  getActiveKeys(): string[] {
    return Array.from(this.activeKeys);
  }

  isKeyActive(key: string): boolean {
    return this.activeKeys.has(key);
  }
}

import Phaser from 'phaser';
import { GameInputManager } from '../input/GameInputManager';

export class MainGameScene extends Phaser.Scene {
  private inputManager!: GameInputManager;
  private isPaused: boolean = false;

  constructor() {
    super({ key: 'MainGame' });
  }

  create() {
    // Initialize input manager
    this.inputManager = new GameInputManager(this);
    this.inputManager.setupKeyboardInput();

    // Create a simple test scene with temporary shapes
    this.createTestScene();

    // Set up keyboard input for pause
    this.input.keyboard?.on('keydown-P', () => {
      this.togglePause();
    });
  }

  private createTestScene() {
    const graphics = this.make.graphics({ x: 0, y: 0 });

    // Draw a simple background rectangle
    graphics.fillStyle(0x87ceeb, 1);
    graphics.fillRect(0, 0, 960, 540);

    // Draw some test shapes
    graphics.fillStyle(0xff0000, 1);
    graphics.fillRect(50, 50, 100, 100);

    graphics.fillStyle(0x00ff00, 1);
    graphics.fillCircle(480, 270, 50);

    graphics.fillStyle(0x0000ff, 1);
    graphics.fillRect(810, 390, 100, 100);

    graphics.generateTexture('test-scene', 960, 540);
    graphics.destroy();

    this.add.image(480, 270, 'test-scene').setOrigin(0.5);

    // Add text to show input status
    this.add.text(16, 16, 'Arrow Keys / WASD: Move', {
      font: '16px Arial',
      color: '#ffffff',
    });

    this.add.text(16, 36, 'P: Pause/Resume', {
      font: '16px Arial',
      color: '#ffffff',
    });

    const statusText = this.add.text(16, 56, 'Input: Ready', {
      font: '16px Arial',
      color: '#00ff00',
    });

    // Update status based on input
    this.events.on('update', () => {
      const keys = this.inputManager.getActiveKeys();
      if (keys.length > 0) {
        statusText.setText(`Input: ${keys.join(', ')}`);
      } else {
        statusText.setText('Input: Ready');
      }
    });
  }

  private togglePause() {
    this.isPaused = !this.isPaused;
    if (this.isPaused) {
      this.physics.pause();
    } else {
      this.physics.resume();
    }

    const pauseText = this.children.getByName('pauseText') as Phaser.GameObjects.Text | null;
    if (pauseText) {
      pauseText.setVisible(this.isPaused);
    } else if (this.isPaused) {
      const text = this.add.text(480, 270, 'PAUSED', {
        font: 'bold 48px Arial',
        color: '#ffffff',
        align: 'center',
      });
      text.setOrigin(0.5);
      text.setName('pauseText');
      text.setDepth(1000);
    }
  }

  update() {
    // Handle continuous input
    this.inputManager.update();
  }
}

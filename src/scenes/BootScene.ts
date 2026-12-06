import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'Boot' });
  }

  preload() {
    // Asset loading will go here in future phases
  }

  create() {
    this.scene.start('MainGame');
  }
}

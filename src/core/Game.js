import Input from './Input.js';
import Player from '../entities/Player.js';
import Enemy from '../entities/Enemy.js';
import Quadtree from '../utils/Quadtree.js';
import HUD from '../ui/HUD.js';
import LevelUpScreen from '../ui/LevelUpScreen.js';
import WaveManager from '../systems/WaveManager.js';

export default class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;

        this.lastTime = 0;
        this.accumulatedTime = 0;
        this.timeStep = 1000 / 60;

        this.input = new Input();
        this.player = new Player(this);
        this.hud = new HUD(this);
        this.levelUpScreen = new LevelUpScreen(this);
        this.waveManager = new WaveManager(this);

        this.enemies = [];
        this.particles = [];
        this.gems = [];
        this.quadtree = new Quadtree({ x: 0, y: 0, width: 0, height: 0 }, 4);

        // Game State
        this.gameTime = 0; // seconds
        this.kills = 0;
        this.isPaused = false;
        this.isGameOver = false;

        // Camera
        this.camera = { x: 0, y: 0 };

        window.addEventListener('resize', () => this.resize());
        this.resize();
    }

    triggerLevelUp() {
        this.isPaused = true;
        this.levelUpScreen.show();
    }

    resumeGame() {
        this.isPaused = false;
        this.lastTime = performance.now();
    }

    gameOver() {
        this.isGameOver = true;
        this.isPaused = true;
        // Simple Game Over UI
        setTimeout(() => {
            if (confirm('Game Over! Restart?')) {
                location.reload();
            }
        }, 100);
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.ctx.imageSmoothingEnabled = false;
    }

    start() {
        this.lastTime = performance.now();
        requestAnimationFrame((timestamp) => this.loop(timestamp));
    }

    loop(timestamp) {
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        this.accumulatedTime += deltaTime;

        while (this.accumulatedTime >= this.timeStep) {
            this.update(this.timeStep / 1000);
            this.accumulatedTime -= this.timeStep;
        }

        this.render();
        requestAnimationFrame((timestamp) => this.loop(timestamp));
    }

    update(dt) {
        if (this.isPaused || this.isGameOver) return;

        this.gameTime += dt;

        this.waveManager.update(dt);
        this.player.update(dt);

        // Camera follows player
        this.camera.x = this.player.x - this.width / 2;
        this.camera.y = this.player.y - this.height / 2;

        // Update Quadtree
        // Define a large enough boundary for now, or dynamic
        // Let's use a 4000x4000 area around player for quadtree to handle current active entities
        const qtSize = 4000;
        this.quadtree = new Quadtree({
            x: this.player.x - qtSize / 2,
            y: this.player.y - qtSize / 2,
            width: qtSize,
            height: qtSize
        }, 4);

        // Update Enemies
        for (const enemy of this.enemies) {
            enemy.update(dt);
            if (enemy.active) {
                this.quadtree.insert({ x: enemy.x, y: enemy.y, userData: enemy });
            }
        }

        // Update Particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.update(dt);
            if (!p.active) {
                this.particles.splice(i, 1);
            }
        }

        // Update Gems
        for (let i = this.gems.length - 1; i >= 0; i--) {
            const gem = this.gems[i];
            gem.update(dt);
            if (!gem.active) {
                this.gems.splice(i, 1);
            }
        }

        // Check Collision Player vs Enemy
        const range = { x: this.player.x - this.player.radius, y: this.player.y - this.player.radius, width: this.player.radius * 2, height: this.player.radius * 2 };
        const candidates = this.quadtree.query(range);

        for (const point of candidates) {
            const enemy = point.userData;
            const dx = this.player.x - enemy.x;
            const dy = this.player.y - enemy.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < this.player.radius + enemy.radius) {
                // Collision!
                this.player.hp -= enemy.damage * dt; // Simple DPS
                if (this.player.hp < 0) {
                    this.player.hp = 0;
                    this.gameOver();
                }
            }
        }
    }

    render() {
        // Clear screen
        this.ctx.fillStyle = '#222';
        this.ctx.fillRect(0, 0, this.width, this.height);

        this.ctx.save();
        this.ctx.translate(-this.camera.x, -this.camera.y);

        this.drawBackgroundGrid();

        // Draw Enemies
        for (const enemy of this.enemies) {
            enemy.draw(this.ctx);
        }

        this.player.draw(this.ctx);

        // Draw Gems
        for (const gem of this.gems) {
            gem.draw(this.ctx);
        }

        // Draw Particles
        for (const p of this.particles) {
            p.draw(this.ctx);
        }

        this.ctx.restore();

        // UI
        this.ctx.fillStyle = 'white';
        this.ctx.font = '16px Monospace';
        this.ctx.fillText(`Pos: ${Math.round(this.player.x)}, ${Math.round(this.player.y)} `, 10, 20);
        this.ctx.fillText(`Enemies: ${this.enemies.length} `, 10, 40);
        this.ctx.fillText(`HP: ${Math.round(this.player.hp)} `, 10, 60);

        this.hud.draw(this.ctx);
    }

    drawBackgroundGrid() {
        const gridSize = 100;
        const startX = Math.floor(this.camera.x / gridSize) * gridSize;
        const startY = Math.floor(this.camera.y / gridSize) * gridSize;

        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();

        for (let x = startX; x < this.camera.x + this.width + gridSize; x += gridSize) {
            this.ctx.moveTo(x, startY);
            this.ctx.lineTo(x, startY + this.height + gridSize);
        }
        for (let y = startY; y < this.camera.y + this.height + gridSize; y += gridSize) {
            this.ctx.moveTo(startX, y);
            this.ctx.lineTo(startX + this.width + gridSize, y);
        }

        this.ctx.stroke();
    }
}

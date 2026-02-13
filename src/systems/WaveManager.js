import Enemy from '../entities/Enemy.js';

export default class WaveManager {
    constructor(game) {
        this.game = game;
        this.timer = 0;
        this.waveIndex = 0;

        // Config from SPEC
        // 0-1 min: Bat
        // 1-3 min: Bat + Skeleton
        // 3 min: BOSS
        // 3-5 min: Skeleton + Zombie
        // ...

        // Spawn Rate (seconds between spawns), decreases over time
        this.spawnRate = 1.0;
        this.spawnTimer = 0;
    }

    update(dt) {
        this.timer += dt;
        this.spawnTimer -= dt;

        // Difficulty scaling
        const minutes = this.timer / 60;

        if (minutes < 1) {
            this.spawnRate = 0.5; // 2 per sec
        } else if (minutes < 3) {
            this.spawnRate = 0.3; // ~3 per sec
        } else if (minutes < 5) {
            this.spawnRate = 0.1; // 10 per sec
        } else {
            this.spawnRate = 0.05; // 20 per sec
        }

        if (this.spawnTimer <= 0) {
            this.spawnEnemy(minutes);
            this.spawnTimer = this.spawnRate;
        }

        // Boss Check (Simple trigger)
        // if (Math.abs(minutes - 3.0) < 0.01 && !this.bossSpawned) ...
    }

    spawnEnemy(minutes) {
        // Determine types based on time
        const types = ['bat'];
        if (minutes >= 1) types.push('skeleton');
        if (minutes >= 3) types.push('zombie');
        if (minutes >= 5) types.push('ghost');

        const type = types[Math.floor(Math.random() * types.length)];

        // Position logic: Outside camera view
        const angle = Math.random() * Math.PI * 2;
        // getting camera dimensions from game
        // Assuming camera is centered on player
        // We want to spawn just outside the view logic.
        // View size is game.width x game.height.
        // Radius should be > sqrt(w^2 + h^2)/2
        const viewRadius = Math.sqrt(this.game.width ** 2 + this.game.height ** 2) / 2;
        const spawnRadius = viewRadius + 100;

        const x = this.game.player.x + Math.cos(angle) * spawnRadius;
        const y = this.game.player.y + Math.sin(angle) * spawnRadius;

        const enemy = new Enemy(this.game, x, y);

        // Apply stats based on type (Override default Enemy stats)
        if (type === 'bat') {
            enemy.hp = 5; enemy.speed = 120; enemy.color = '#555'; enemy.radius = 10;
        } else if (type === 'skeleton') {
            enemy.hp = 15; enemy.speed = 90; enemy.color = '#eee'; enemy.radius = 12;
        } else if (type === 'zombie') {
            enemy.hp = 30; enemy.speed = 60; enemy.color = '#2e8b57'; enemy.radius = 14;
        } else if (type === 'ghost') {
            enemy.hp = 20; enemy.speed = 70; enemy.color = 'rgba(255,255,255,0.5)'; enemy.radius = 12;
        }

        this.game.enemies.push(enemy);
    }
}

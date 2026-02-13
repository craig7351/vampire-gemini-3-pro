import Gem from './Gem.js';

export default class Enemy {
    constructor(game, x, y) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.radius = 12;
        this.color = '#ff0000';

        // Stats
        this.speed = 80;
        this.hp = 10;
        this.damage = 5;
        this.xpValue = 1;

        this.active = true;
    }

    update(dt) {
        if (!this.active) return;

        // Simple tracking AI
        const player = this.game.player;
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0) {
            this.x += (dx / dist) * this.speed * dt;
            this.y += (dy / dist) * this.speed * dt;
        }

        // Soft collision with other enemies (optional, simple separation)
        // For MVP we might skip complex flocking to save performance or time.
    }

    die() {
        if (!this.active) return;
        this.active = false;
        this.game.gems.push(new Gem(this.game, this.x, this.y, this.xpValue));
    }

    draw(ctx) {
        if (!this.active) return;

        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

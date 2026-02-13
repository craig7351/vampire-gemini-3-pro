export default class Gem {
    constructor(game, x, y, value) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.value = value;
        this.color = value === 1 ? '#00bfff' : (value === 10 ? '#00ff00' : '#ff0000');
        this.radius = 4;
        this.active = true;

        // Magnet effect
        this.magnetized = false;
        this.speed = 0;
    }

    update(dt) {
        if (!this.active) return;

        const player = this.game.player;
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const distSq = dx * dx + dy * dy;

        // Magnet check
        const magnetRange = player.magnet || 100; // default magnet if not set
        if (distSq < magnetRange * magnetRange) {
            this.magnetized = true;
        }

        if (this.magnetized) {
            this.speed += 500 * dt; // Acceleration
            const dist = Math.sqrt(distSq);
            this.x += (dx / dist) * this.speed * dt;
            this.y += (dy / dist) * this.speed * dt;

            // Pickup
            if (dist < player.radius) {
                this.active = false;
                player.gainXp(this.value);
            }
        }
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();

        // Shine effect
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 1;
        ctx.stroke();
    }
}

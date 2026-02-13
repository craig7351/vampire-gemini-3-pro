import DamageText from './DamageText.js';

export default class Bullet {
    constructor(game, x, y, dx, dy, speed, damage, duration, penetration, color) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.speed = speed;
        this.damage = damage;
        this.life = duration;
        this.penetration = penetration;
        this.color = color || 'yellow';
        this.radius = 5;

        this.active = true;
        this.hitList = new Set(); // Enemies hit by this bullet instance
    }

    update(dt) {
        if (!this.active) return;

        this.life -= dt;
        if (this.life <= 0) {
            this.active = false;
            return;
        }

        this.x += this.dx * this.speed * dt;
        this.y += this.dy * this.speed * dt;

        this.checkCollision();
    }

    checkCollision() {
        // Query Quadtree
        const range = {
            x: this.x - this.radius,
            y: this.y - this.radius,
            width: this.radius * 2,
            height: this.radius * 2
        };

        const candidates = this.game.quadtree.query(range);

        for (const point of candidates) {
            const enemy = point.userData;
            if (this.hitList.has(enemy)) continue; // Don't hit same enemy twice with same bullet? 
            // Actually for penetration we might want to but usually there is a cooldown or we just don't.
            // For simple penetration, we hit once per bullet instance per enemy.

            const dx = this.x - enemy.x;
            const dy = this.y - enemy.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < this.radius + enemy.radius) {
                // Hit
                enemy.hp -= this.damage;
                this.game.particles.push(new DamageText(enemy.x, enemy.y - 20, this.damage));

                this.hitList.add(enemy);
                this.penetration--;

                if (enemy.hp <= 0) {
                    enemy.die();
                    this.game.kills++;
                }

                if (this.penetration <= 0) {
                    this.active = false;
                    return;
                }
            }
        }
    }

    draw(ctx) {
        if (!this.active) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

export default class Weapon {
    constructor(game, owner) {
        this.game = game;
        this.owner = owner;

        // Stats (Override in subclasses)
        this.level = 1;
        this.damage = 10;
        this.cooldown = 1; // seconds
        this.area = 1;
        this.speed = 1;
        this.duration = 1;

        this.cooldownTimer = 0;
    }

    update(dt) {
        this.cooldownTimer -= dt;
        if (this.cooldownTimer <= 0) {
            this.fire();
            this.cooldownTimer = this.cooldown; // Reset timer
        }
    }

    fire() {
        // Override in subclasses
    }

    // Helper to find nearest enemy
    getNearestEnemy() {
        let nearest = null;
        let minDist = Infinity;

        for (const enemy of this.game.enemies) {
            if (!enemy.active) continue;

            const dx = enemy.x - this.owner.x;
            const dy = enemy.y - this.owner.y;
            const dist = dx * dx + dy * dy;

            if (dist < minDist) {
                minDist = dist;
                nearest = enemy;
            }
        }
        return nearest;
    }
}

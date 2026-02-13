import Weapon from '../Weapon.js';
import DamageText from '../DamageText.js';

export default class Whip extends Weapon {
    constructor(game, owner) {
        super(game, owner);
        this.damage = 10;
        this.cooldown = 1.5;
        this.area = { w: 100, h: 50 }; // Width, Height
        this.offset = { x: 50, y: 0 }; // Relative to player

        // Visuals
        this.activeHitbox = null; // { x, y, w, h, timer }
    }

    fire() {
        // Attack horizontally in facing direction (Simple version: always Right for now, or alternating)
        // Detailed SPEC: "Horizontal forward scan". Let's alternate Left/Right or just Right first.
        // Let's implement alternating Left/Right like the original game.
        this.side = this.side === 1 ? -1 : 1;

        const hitbox = {
            x: this.owner.x + (this.side === 1 ? this.offset.x : -this.offset.x - this.area.w),
            y: this.owner.y - this.area.h / 2,
            w: this.area.w,
            h: this.area.h,
            timer: 0.2, // Duration of the hit frame
            processed: new Set() // Track enemies hit in this swing
        };

        this.activeHitbox = hitbox;
    }

    update(dt) {
        super.update(dt);

        if (this.activeHitbox) {
            this.activeHitbox.timer -= dt;
            if (this.activeHitbox.timer <= 0) {
                this.activeHitbox = null;
            } else {
                this.checkCollision();
            }
        }
    }

    checkCollision() {
        if (!this.activeHitbox) return;

        // Defines query range for Quadtree
        const range = {
            x: this.activeHitbox.x,
            y: this.activeHitbox.y,
            width: this.activeHitbox.w,
            height: this.activeHitbox.h
        };

        const candidates = this.game.quadtree.query(range);

        for (const point of candidates) {
            const enemy = point.userData;
            if (this.activeHitbox.processed.has(enemy)) continue;

            // AABB Collision (Rectangle vs Circle-ish)
            // Simple AABB vs Point (Enemy center) for now
            if (enemy.x >= range.x && enemy.x <= range.x + range.width &&
                enemy.y >= range.y && enemy.y <= range.y + range.height) {

                // Hit!
                const dmg = this.damage;
                enemy.hp -= dmg;
                this.game.particles.push(new DamageText(enemy.x, enemy.y - 20, dmg));

                // Pushback
                const pushDir = enemy.x > this.owner.x ? 1 : -1;
                enemy.x += pushDir * 10;

                if (enemy.hp <= 0) {
                    enemy.die();
                    this.game.kills++;
                    // Drop Gem (TODO)
                }

                this.activeHitbox.processed.add(enemy);
            }
        }
    }

    draw(ctx) {
        if (this.activeHitbox) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.fillRect(this.activeHitbox.x, this.activeHitbox.y, this.activeHitbox.w, this.activeHitbox.h);
        }
    }
}

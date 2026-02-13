import Weapon from '../Weapon.js';
import Bullet from '../Bullet.js';

export default class MagicWand extends Weapon {
    constructor(game, owner) {
        super(game, owner);
        this.damage = 15;
        this.cooldown = 1.0;
        this.speed = 300;
        this.duration = 2; // Bullet life
        this.penetration = 1;
    }

    fire() {
        const target = this.getNearestEnemy();
        if (!target) return; // No target, don't fire or fire random? SPEC says nearest.

        const dx = target.x - this.owner.x;
        const dy = target.y - this.owner.y;
        const length = Math.sqrt(dx * dx + dy * dy);

        const ndx = dx / length;
        const ndy = dy / length;

        // Create Bullet
        const bullet = new Bullet(
            this.game,
            this.owner.x,
            this.owner.y,
            ndx,
            ndy,
            this.speed,
            this.damage,
            this.duration,
            this.penetration,
            '#00ffff'
        );

        this.game.particles.push(bullet); // Treating bullets as particles for simple update/draw loop?
        // Wait, particles loop in Game.js handles update/draw.
        // But Bullets need collision which particles loop usually doesn't have if it's just visual.
        // However, my Bullet class HAS collision logic in update().
        // So yes, I can push it to particles array if I want, OR a separate bullets array.
        // Given Game.js loops particles and calls update/draw, and Bullet has update/draw, it works!
        // BUT Bullet collision needs Game reference, which it has.
        // Good.
    }
}

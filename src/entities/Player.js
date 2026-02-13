import Whip from './weapons/Whip.js';
import MagicWand from './weapons/MagicWand.js';

export default class Player {
    constructor(game) {
        this.game = game;
        this.x = game.width / 2;
        this.y = game.height / 2;
        this.radius = 16;
        this.color = '#00ff00';

        // Stats
        this.speed = 150; // pixels per second
        this.hp = 100;
        this.maxHp = 100;

        this.xp = 0;
        this.level = 1;
        this.nextLevelXp = 5;

        // Combat
        this.weapons = [];
        this.weapons.push(new Whip(game, this));
        this.weapons.push(new MagicWand(game, this));
    }

    update(dt) {
        const input = this.game.input.getAxis();

        if (input.x !== 0 || input.y !== 0) {
            this.x += input.x * this.speed * dt;
            this.y += input.y * this.speed * dt;
        }

        // Boundary check (assuming simple world bounds for now, e.g. 2000x2000)
        // For now we just keep player, later we move camera. 
        // But SPEC says infinite tiling background. 
        // So player position can increase infinitely.

        // Update Weapons
        for (const weapon of this.weapons) {
            weapon.update(dt);
        }
    }

    gainXp(amount) {
        this.xp += amount;
        if (this.xp >= this.nextLevelXp) {
            this.levelUp();
        }
    }

    levelUp() {
        this.level++;
        this.xp -= this.nextLevelXp;
        this.nextLevelXp = Math.floor(this.nextLevelXp * 1.2) + 10;
        // TODO: Trigger UI Level Up Choice
        this.game.triggerLevelUp();
    }

    draw(ctx) {
        // Draw Weapons (Under player?)
        for (const weapon of this.weapons) {
            if (weapon.draw) weapon.draw(ctx);
        }

        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();

        // Draw HP bar
        const hpBarWidth = 40;
        const hpBarHeight = 4;
        const hpPercent = this.hp / this.maxHp;

        ctx.fillStyle = 'red';
        ctx.fillRect(this.x - hpBarWidth / 2, this.y + this.radius + 10, hpBarWidth, hpBarHeight);

        ctx.fillStyle = 'green';
        ctx.fillRect(this.x - hpBarWidth / 2, this.y + this.radius + 10, hpBarWidth * hpPercent, hpBarHeight);
    }
}

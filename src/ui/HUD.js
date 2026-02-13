export default class HUD {
    constructor(game) {
        this.game = game;
    }

    draw(ctx) {
        const player = this.game.player;
        const width = this.game.width;

        // XP Bar (Top)
        const xpPercent = Math.min(1, player.xp / player.nextLevelXp);
        ctx.fillStyle = '#444';
        ctx.fillRect(0, 0, width, 10);
        ctx.fillStyle = '#00bfff';
        ctx.fillRect(0, 0, width * xpPercent, 10);

        // Stats Text
        ctx.fillStyle = 'white';
        ctx.font = 'bold 20px Monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`LV ${player.level}`, 10, 40);

        // HP Bar
        /*
        ctx.fillStyle = '#333';
        ctx.fillRect(10, 50, 200, 20);
        ctx.fillStyle = 'red';
        ctx.fillRect(10, 50, 200 * (player.hp / player.maxHp), 20);
        */
        // Player has own HP bar, but HUD is better.

        // Timer (Top Center)
        const time = Math.floor(this.game.accumulatedTime / 1000) + Math.floor(this.game.lastTime / 1000);
        // Wait, game.accumulatedTime is loop buffer. 
        // We need total game time.
        // Game should track `this.gameTime`.

        const minutes = Math.floor(this.game.gameTime / 60);
        const seconds = Math.floor(this.game.gameTime % 60);
        const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

        ctx.textAlign = 'center';
        ctx.fillText(timeStr, width / 2, 40);

        // Kills (Top Right)
        ctx.textAlign = 'right';
        ctx.fillText(`Kills: ${this.game.kills}`, width - 10, 40);
    }
}

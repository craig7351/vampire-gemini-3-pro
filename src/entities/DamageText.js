export default class DamageText {
    constructor(x, y, text) {
        this.x = x;
        this.y = y;
        this.text = text;
        this.life = 1.0; // seconds
        this.velocity = { x: (Math.random() - 0.5) * 20, y: -50 };
        this.active = true;
    }

    update(dt) {
        this.life -= dt;
        if (this.life <= 0) {
            this.active = false;
            return;
        }

        this.x += this.velocity.x * dt;
        this.y += this.velocity.y * dt;
        this.velocity.y += 100 * dt; // Gravity
    }

    draw(ctx) {
        ctx.globalAlpha = Math.max(0, this.life);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 12px Monospace';
        ctx.fillText(this.text, this.x, this.y);
        ctx.globalAlpha = 1.0;
    }
}

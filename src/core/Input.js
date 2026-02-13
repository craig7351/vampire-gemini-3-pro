export default class Input {
    constructor() {
        this.keys = new Set();
        this.x = 0;
        this.y = 0;

        window.addEventListener('keydown', (e) => this.onKeyDown(e));
        window.addEventListener('keyup', (e) => this.onKeyUp(e));
    }

    onKeyDown(e) {
        this.keys.add(e.code);
        this.updateAxis();
    }

    onKeyUp(e) {
        this.keys.delete(e.code);
        this.updateAxis();
    }

    updateAxis() {
        this.x = 0;
        this.y = 0;

        if (this.keys.has('ArrowLeft') || this.keys.has('KeyA')) this.x -= 1;
        if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) this.x += 1;
        if (this.keys.has('ArrowUp') || this.keys.has('KeyW')) this.y -= 1;
        if (this.keys.has('ArrowDown') || this.keys.has('KeyS')) this.y += 1;

        // Normalize vector if diagonal movement
        if (this.x !== 0 && this.y !== 0) {
            const length = Math.sqrt(this.x * this.x + this.y * this.y);
            this.x /= length;
            this.y /= length;
        }
    }

    getAxis() {
        return { x: this.x, y: this.y };
    }
}

export default class Quadtree {
    constructor(boundary, capacity) {
        this.boundary = boundary; // { x, y, width, height }
        this.capacity = capacity;
        this.points = [];
        this.divided = false;
    }

    // Insert point: { x, y, userData }
    insert(point) {
        if (!this.contains(this.boundary, point)) {
            return false;
        }

        if (this.points.length < this.capacity) {
            this.points.push(point);
            return true;
        }

        if (!this.divided) {
            this.subdivide();
        }

        return (
            this.northeast.insert(point) ||
            this.northwest.insert(point) ||
            this.southeast.insert(point) ||
            this.southwest.insert(point)
        );
    }

    subdivide() {
        const x = this.boundary.x;
        const y = this.boundary.y;
        const w = this.boundary.width / 2;
        const h = this.boundary.height / 2;

        this.northeast = new Quadtree({ x: x + w, y: y, width: w, height: h }, this.capacity);
        this.northwest = new Quadtree({ x: x, y: y, width: w, height: h }, this.capacity);
        this.southeast = new Quadtree({ x: x + w, y: y + h, width: w, height: h }, this.capacity);
        this.southwest = new Quadtree({ x: x, y: y + h, width: w, height: h }, this.capacity);

        this.divided = true;
    }

    query(range, found) {
        if (!found) found = [];

        if (!this.intersects(this.boundary, range)) {
            return found;
        }

        for (let p of this.points) {
            if (this.contains(range, p)) {
                found.push(p);
            }
        }

        if (this.divided) {
            this.northwest.query(range, found);
            this.northeast.query(range, found);
            this.southwest.query(range, found);
            this.southeast.query(range, found);
        }

        return found;
    }

    clear() {
        this.points = [];
        this.divided = false;
        this.northeast = null;
        this.northwest = null;
        this.southeast = null;
        this.southwest = null;
    }

    contains(rect, point) {
        return (
            point.x >= rect.x &&
            point.x < rect.x + rect.width &&
            point.y >= rect.y &&
            point.y < rect.y + rect.height
        );
    }

    intersects(rectA, rectB) {
        return !(
            rectB.x > rectA.x + rectA.width ||
            rectB.x + rectB.width < rectA.x ||
            rectB.y > rectA.y + rectA.height ||
            rectB.y + rectB.height < rectA.y
        );
    }
}

const contexts = [];
class Context {
    constructor() {
        this.points = [];
    }
    update() {
        for (const p of this.points) {
            p.update();
        }
    }
    display() {
        for (const p of this.points) {
            p.display();
        }
    }
}

class Point {
    constructor(pos, vel, ctx) {
        this.pos = pos;
        this.ppos = [...pos];
        this.vel = vel;

        this.ctx = ctx;
    }
    update() {
        this.ppos[0] = this.pos[0];
        this.ppos[1] = this.pos[1];
        this.pos[0] += this.vel[0] * dt;
        this.pos[1] += this.vel[1] * dt;

        for (const p of this.ctx.points) {
            if (p === this) continue;

            const dx = this.pos[0] - p.pos[0],
                dy = this.pos[1] - p.pos[1];
            const r = Math.sqrt(dx ** 2 + dy ** 2); // Softening to prevent unrealistic motions (partially due to integration errors)
            const mag = C / r ** 2;
            this.vel[0] -= dx / r * mag * dt; // Minus sign comes from line integral
            this.vel[1] -= dy / r * mag * dt;
        }
    }
    display() {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.beginPath();
        ctx.moveTo(this.ppos[0], this.ppos[1]);
        ctx.lineTo(this.pos[0], this.pos[1]);
        // ctx.arc(this.pos[0], this.pos[1], 0.001, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.closePath();
    }
}
const points = [];
class Point {
    constructor(pos, vel) {
        this.pos = pos;
        this.vel = vel;

        this.trail = [];
    }
    update() {
        this.pos[0] += this.vel[0] * presets[pname].dt;
        this.pos[1] += this.vel[1] * presets[pname].dt;

        const r = Math.sqrt(this.pos[0] ** 2 + this.pos[1] ** 2);
        const mag = presets[pname].F(r);
        this.vel[0] -= this.pos[0] / r * mag * presets[pname].dt; // Minus sign comes from line integral
        this.vel[1] -= this.pos[1] / r * mag * presets[pname].dt;
    }
    display() {
        if (frame % 3 == 0) {
            this.trail.unshift([this.pos[0], this.pos[1]]);
            if (this.trail.length > presets[pname].maxTrailLength) this.trail.pop();
        }

        for (let i = 0; i < this.trail.length - 1; i ++) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${1 - i / this.trail.length})`;
            
            ctx.beginPath();
            if (i === 0)
                ctx.moveTo(this.pos[0], this.pos[1]);
            else ctx.moveTo(this.trail[i - 1][0], this.trail[i - 1][1]);
            
            ctx.lineTo(this.trail[i][0], this.trail[i][1]);
            ctx.stroke();
            ctx.closePath();
        }

        ctx.beginPath();
        ctx.arc(this.pos[0], this.pos[1], 0.5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.closePath();
    }
}

const vel = Math.sqrt(1 / Math.sqrt(3));

const goldenRatio = 2 / (1 + Math.sqrt(5));
for (let o = 0; o < 100; o ++) {
    const ctx = new Context();
    for (let i = 0; i < 3; i ++) {
        const angle = i * Math.PI * 2 / 3;

        const oAngle = 2 * Math.PI * goldenRatio * o;
        const dist = Math.sqrt(o / 9) * 10e-6;
        const dx = dist * Math.cos(oAngle),
            dy = dist * Math.sin(oAngle);
        
        ctx.points.push(new Point(
            [Math.cos(angle) + (i === 0 ? dx : 0), Math.sin(angle) + (i === 0 ? dy : 0)],
            [vel * Math.cos(angle + Math.PI / 2), vel * Math.sin(angle + Math.PI / 2)],
            ctx
        ));
    }
    contexts.push(ctx);
}


const loop = () => {
    // ctx.clearRect(0, 0, width, height);


    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    for (let i = 0; i < 10; i ++) { 
        for (const ctx of contexts) {
            ctx.update();
            ctx.display();
        }
    }

    ctx.restore();

    window.requestAnimationFrame(loop);
};
loop();


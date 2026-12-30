const tracePath = () => {
    ctx.fillStyle = 'rgb(240, 240, 240)';
    
    if (frame % 100 === 0) {
        if (points.length < (presets[pname].many ?? 1)) {
            points.push(new Point([...presets[pname].pos], [...presets[pname].vel]));
        } else if (presets[pname].many) {
            points.shift();
        }
    }

    for (const p of points) {
        p.update();
        p.display();
    }

    frame ++;
};

const loop = () => {
    ctx.clearRect(0, 0, width, height);


    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgb(60, 168, 50)';
    ctx.lineWidth = 3 / scale;

    ctx.beginPath();
    ctx.arc(0, 0, 0.5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.closePath();

    ctx.setLineDash([]);

    tracePath();

    ctx.restore();
    
    window.requestAnimationFrame(loop);
};
loop();


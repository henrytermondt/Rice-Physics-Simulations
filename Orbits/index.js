const tracePath = L => {
    L += 0.0001; // Softening to prevent division by zero
    ctx.strokeStyle = 'rgb(240, 240, 240)';
    
    E = L ** 2 / (2 * m * r0 ** 2) - G * M * m / r0;
    eccentricity = Math.sqrt(1 + 2 * E * L ** 2 / (m * C ** 2));

    ctx.beginPath();
    const theta0 = eccentricity < 1 ? 0 : Math.acos(1 / eccentricity),
        thetaMax = eccentricity < 1 ? Math.PI * 2 : 2 * Math.PI - theta0;

    for (let theta = theta0; theta < thetaMax; theta += 0.01) {
        const r = L ** 2 / (G * M * (1 - eccentricity * Math.cos(theta))) * Math.sign(circL - L);
        if (Math.abs(r) > width) continue;

        ctx.lineTo(r * Math.cos(theta), r * Math.sin(theta));
    }

    ctx.closePath();
    ctx.stroke();

    const arg = (1 - L ** 2 / (G * M * earthRadius)) / eccentricity;
    if (Math.abs(arg) <= 1) {
        const collisionAngle = Math.acos(arg);
        ctx.fillStyle = 'rgb(168, 50, 50, 0.4)';
        ctx.beginPath();
        ctx.arc(earthRadius * Math.cos(collisionAngle), earthRadius * Math.sin(collisionAngle), 0.7, 0, 2 * Math.PI);
        ctx.arc(earthRadius * Math.cos(2 * Math.PI - collisionAngle), earthRadius * Math.sin(2 * Math.PI - collisionAngle), 0.7, 0, 2 * Math.PI);
        ctx.fill();
        ctx.closePath();

        ctx.beginPath();
        ctx.fillStyle = 'rgb(168, 50, 50)';
        ctx.arc(earthRadius * Math.cos(collisionAngle), earthRadius * Math.sin(collisionAngle), 0.3, 0, 2 * Math.PI);
        ctx.arc(earthRadius * Math.cos(2 * Math.PI - collisionAngle), earthRadius * Math.sin(2 * Math.PI - collisionAngle), 0.3, 0, 2 * Math.PI);
        ctx.fill();
        ctx.closePath();
    }

};

const pauses = {
    circle: false,
    parabola: false,
};
const controlSequence = () => {
    if (L > circL && !pauses.circle) {
        highlighting = true;
        pauses.circle = true;

        setTimeout(unhighlight, 1500);
    }

    if (L > paraL && !pauses.parabola) {
        highlighting = true;
        pauses.parabola = true;

        setTimeout(unhighlight, 1500);
    }
    
    if (L > 12) {
        L = 0;
        highlighting = true;
        pauses.circle = pauses.parabola = false;
        lInput.value = 0;

        setTimeout(unhighlight, 1500);
    }

    if (playing && !highlighting) {
        L += 0.005;
        lInput.value = L;
    }
};

const loop = () => {
    ctx.clearRect(0, 0, width, height);


    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);

    ctx.strokeStyle = ctx.fillStyle = 'rgb(60, 168, 50)';
    ctx.lineWidth = 3 / scale;
    ctx.setLineDash([13 / scale, 10 / scale]);

    ctx.beginPath();
    ctx.arc(0, 0, earthRadius, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.closePath();

    ctx.beginPath();
    ctx.arc(0, 0, 0.5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.closePath();

    ctx.setLineDash([]);

    controlSequence();

    tracePath(L);



    ctx.restore();
    
    
    if (playing) {
        text = pauses.parabola ? 'Hyperbola' : 'Ellipse';
        if (highlighting) {
            text = pauses.parabola ? 'Parbola' : pauses.circle ? 'Circle' : 'Line';
        }
    }
    ctx.fillStyle = 'rgb(240, 240, 240)';
    ctx.fillText(text, width - (width / 2 - r0 * scale) / 2, height / 2);

    window.requestAnimationFrame(loop);
};
loop();


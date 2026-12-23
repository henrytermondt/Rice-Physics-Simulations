const canvas = document.getElementById('canvas'),
    ctx = canvas.getContext('2d');

let width, height, scale;
const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    scale = Math.min(width, height) / 100;

    ctx.font = '40px Poppins';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
};
onresize = resize;
resize();

let playing = !false;
const playButton = document.getElementById('play');
playButton.onclick = () => {
    playButton.textContent = playing ? 'Play' : 'Pause';
    
    playing = !playing;
};

let highlighting = true;
const unhighlight = () => highlighting = false;
setTimeout(unhighlight, 1500);

const earthRadius = 13;

const G = 1,
    M = 1,
    m = 1,
    C = G * M * m;
let L = 0;
const r0 = 20;
const circL = m * Math.sqrt(G * M * r0),
    paraL = circL * Math.sqrt(2); // That's kind of interesting!

let E, eccentricity;
const calcVals = L => {
    L += 0.0001; // Softening to prevent division by zero
    E = L ** 2 / (2 * m * r0 ** 2) - G * M * m / r0;
    eccentricity = Math.sqrt(1 + 2 * E * L ** 2 / (m * C ** 2));
};
calcVals();

document.getElementById('circle-tic').value = circL.toFixed(2);
document.getElementById('parabola-tic').value = paraL.toFixed(2);

let text;

const lInput = document.getElementById('l-input');
lInput.oninput = () => {
    playing = false;
    playButton.textContent = 'Play';
    L = +lInput.value;

    E = L ** 2 / (2 * m * r0 ** 2) - G * M * m / r0;
    eccentricity = Math.sqrt(1 + 2 * E * L ** 2 / (m * C ** 2));

    text = eccentricity < 1 ? 'Ellipse' : 'Hyperbola';
    if (L == 0) text = 'Line';
    if (L == circL.toFixed(2)) text = 'Circle';
    if (L == paraL.toFixed(2)) text = 'Parabola';
};

lInput.setAttribute('list', 'markers');
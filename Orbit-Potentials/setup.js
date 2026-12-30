const canvas = document.getElementById('canvas'),
    ctx = canvas.getContext('2d');

let width, height, scale;
const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    scale = Math.min(width, height) / 100;
};
onresize = resize;
resize();


let F = r => 10 / r ** 2;
let dt = 0.1;

let pos, vel;
let frame = 0;
let many;
let pname;

const presets = {
    gravity: {
        F: r => 15 / r ** 2,
        dt: 0.1,
        pos: [33, 0],
        vel: [0, 0.4],
        maxTrailLength: 200,
    },
    spring: {
        F: r => 0.5 * r,
        dt: 0.007,
        pos: [33, 0],
        vel: [0, 10],
        maxTrailLength: 200,
    },
    rutherford: {
        F: r => -1 / r ** 2,
        dt: 0.05,
        get pos() {
            return [30, Math.random() * 6 - 3];
        },
        vel: [-2, 0],
        many: 15,
        maxTrailLength: 50,
    },
    spiral: {
        F: r => 1 / r ** 3,
        dt: 0.1,
        pos: [1, 0],
        vel: [0, 1],
        maxTrailLength: 200,
    }
};
pname = 'gravity';

const reset = () => {
    points.length = 0;
    frame = 0;
};
document.getElementById('reset').onclick = reset;

const dropdown = document.getElementById('dropdown');
dropdown.onchange = () => {
    pname = dropdown.value;
    reset();
};
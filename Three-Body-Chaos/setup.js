const canvas = document.getElementById('canvas'),
    ctx = canvas.getContext('2d');

let width, height, scale;
const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    scale = Math.min(width, height) / 10;

    ctx.lineWidth = 1 / scale;
};
onresize = resize;
resize();

let dt = 0.001;
const C = 1;
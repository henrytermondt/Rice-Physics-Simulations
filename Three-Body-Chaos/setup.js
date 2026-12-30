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
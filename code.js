import {player} from './player.js';



const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Platform data: [x, y, width, height]
const platforms = [
    [100, 350, 200, 20],
    [350, 250, 150, 20],
    [600, 180, 120, 20]
];

// Draw platforms
function drawPlatforms() {
    ctx.fillStyle = '#654321';
    platforms.forEach(([x, y, w, h]) => {
        ctx.fillRect(x, y, w, h);
    });
}

drawPlatforms();
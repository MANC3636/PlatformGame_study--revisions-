const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game variables
let player = { x: 50, y: 300, width: 50, height: 50, color: 'blue', dy: 0, gravity: 0.5, jumpStrength: -10 };
let obstacles = [];
let score = 0;
let highScore = 0;
let gameOver = false;

// Load high score from localStorage if available
try {
    const stored = localStorage.getItem('pg_highScore');
    if (stored !== null) highScore = parseInt(stored, 10) || 0;
} catch (e) {
    // ignore storage errors
}

// Handle player jump and restart
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && player.y >= 300 && !gameOver) {
        player.dy = player.jumpStrength;
    }
    if ((e.key === 'r' || e.key === 'R') && gameOver) {
        restartGame();
    }
});

// Create obstacles
function createObstacle() {
    const height = Math.random() * 100 + 20;
    obstacles.push({ x: canvas.width, y: 400 - height, width: 20, height: height, color: 'red' });
}

// Restart game
function restartGame() {
    // persist high score
    try {
        const stored = localStorage.getItem('pg_highScore');
        if (!stored || score > parseInt(stored, 10)) {
            localStorage.setItem('pg_highScore', String(Math.max(score, highScore)));
        }
    } catch (e) {}

    // reset
    score = 0;
    obstacles = [];
    player.x = 50;
    player.y = 300;
    player.dy = 0;
    gameOver = false;
    // restart loop
    requestAnimationFrame(gameLoop);
}

// Update game state
function update() {
    if (gameOver) return;

    // Update player position
    player.dy += player.gravity;
    player.y += player.dy;
    if (player.y > 300) {
        player.y = 300;
        player.dy = 0;
    }

    // Update obstacles
    for (let i = obstacles.length - 1; i >= 0; i--) {
        obstacles[i].x -= 5;
        if (obstacles[i].x + obstacles[i].width < 0) {
            obstacles.splice(i, 1);
            score++;
            if (score > highScore) highScore = score; // keep high score in memory
        }
        // Check for collision
        if (player.x < obstacles[i].x + obstacles[i].width &&
            player.x + player.width > obstacles[i].x &&
            player.y < obstacles[i].y + obstacles[i].height &&
            player.y + player.height > obstacles[i].y) {
            gameOver = true;
            // persist high score on game end
            try {
                const stored = localStorage.getItem('pg_highScore');
                if (!stored || score > parseInt(stored, 10)) {
                    localStorage.setItem('pg_highScore', String(Math.max(score, highScore)));
                }
            } catch (e) {}
        }
    }

    // Create new obstacle randomly
    if (Math.random() < 0.02) {
        createObstacle();
    }
}

// Draw game elements
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw obstacles
    obstacles.forEach(obstacle => {
        ctx.fillStyle = obstacle.color;
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });

    // Draw score and high score
    ctx.fillStyle = 'black';
    ctx.font = '20px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Score: ${score}`, 10, 25);
    ctx.fillText(`High: ${highScore}`, 10, 50);
}

// Game loop
function gameLoop() {
    update();
    draw();
    if (!gameOver) {
        requestAnimationFrame(gameLoop);
    } else {
        ctx.fillStyle = 'black';
        ctx.font = '48px serif';
        ctx.textAlign = 'center';
        ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2 - 20);
        ctx.font = '24px sans-serif';
        ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
        ctx.fillText(`Press 'R' to restart`, canvas.width / 2, canvas.height / 2 + 60);
    }
}

// Start the game
requestAnimationFrame(gameLoop);

// Exports (if using modules)
export { player, obstacles, score, highScore, gameOver, createObstacle, update, draw, restartGame };
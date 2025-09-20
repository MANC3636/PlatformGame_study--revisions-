const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');

    // Game variables
    let player = { x: 50, y: 300, width: 50, height: 50, color: 'blue', dy: 0, gravity: 0.5, jumpStrength: -10 };
    let obstacles = [];
    let score = 0;
    let gameOver = false;

    // Handle player jump
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && player.y >= 300) {
            player.dy = player.jumpStrength;
        }
    });
    export { player, obstacles, score, gameOver, createObstacle, update, draw };
    // Create obstacles
    function createObstacle() {
        const height = Math.random() * 100 + 20;
        obstacles.push({ x: canvas.width, y: 400 - height, width: 20, height: height, color: 'red' });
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
            }
            // Check for collision
            if (player.x < obstacles[i].x + obstacles[i].width &&
                player.x + player.width > obstacles[i].x &&
                player.y < obstacles[i].y + obstacles[i].height &&
                player.y + player.height > obstacles[i].y) {
                gameOver = true;
            }
        }

        // Create new obstacle every 150 frames
        if (Math.random() < 0.02) {
            createObstacle();
        }
    }

    // Draw game elements
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        console.log("Drawing player at:", player.x, player.y);

        // Draw player
        ctx.fillStyle = player.color;
        ctx.fillRect(player.x, player.y, player.width, player.height);

        // Draw obstacles
        obstacles.forEach(obstacle => {
            ctx.fillStyle = obstacle.color;
            ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        })};

    // Game loop
    function gameLoop() {
        update(); 
        
        draw();
        if (!gameOver) {
            requestAnimationFrame(gameLoop);
        } else {
            ctx.fillStyle = 'black';
            ctx.font = '48px serif';
            ctx.fillText('Game Over', canvas.width / 2 - 100, canvas.height / 2);
        }  }
        
    gameLoop(); 
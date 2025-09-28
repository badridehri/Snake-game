document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const startButton = document.getElementById('startButton');
    const scoreElement = document.getElementById('score');

    // Set canvas size
    canvas.width = 400;
    canvas.height = 400;

    const gridSize = 20;
    const tileCount = canvas.width / gridSize;
    let score = 0;

    // Game state
    let snake = [
        { x: 10, y: 10 }
    ];
    let food = { x: 15, y: 15 };
    let dx = 0;
    let dy = 0;
    let gameStarted = false;
    let gameLoop = null;

    // Colors
    const colors = {
        snake: '#4CAF50',
        food: '#FF5252',
        head: '#45a049'
    };

    function drawGame() {
        clearCanvas();
        moveSnake();
        drawSnake();
        drawFood();
        checkCollision();
        checkFoodCollision();
    }

    function clearCanvas() {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    function drawSnake() {
        snake.forEach((segment, index) => {
            ctx.fillStyle = index === 0 ? colors.head : colors.snake;
            ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
        });
    }

    function drawFood() {
        ctx.fillStyle = colors.food;
        ctx.beginPath();
        ctx.arc(
            food.x * gridSize + gridSize/2,
            food.y * gridSize + gridSize/2,
            gridSize/2 - 2,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }

    function moveSnake() {
        const head = { x: snake[0].x + dx, y: snake[0].y + dy };

        // Wrap around screen edges
        head.x = (head.x + tileCount) % tileCount;
        head.y = (head.y + tileCount) % tileCount;

        snake.unshift(head);

        // Remove tail if no food was eaten
        if (head.x !== food.x || head.y !== food.y) {
            snake.pop();
        } else {
            score += 10;
            scoreElement.textContent = score;
            generateFood();
        }
    }

    function generateFood() {
        while (true) {
            food = {
                x: Math.floor(Math.random() * tileCount),
                y: Math.floor(Math.random() * tileCount)
            };
            // Check if food spawned on snake
            if (!snake.some(segment => segment.x === food.x && segment.y === food.y)) {
                break;
            }
        }
    }

    function checkCollision() {
        // Check self-collision
        for (let i = 1; i < snake.length; i++) {
            if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
                gameOver();
            }
        }
    }

    function checkFoodCollision() {
        const head = snake[0];
        if (head.x === food.x && head.y === food.y) {
            score += 10;
            scoreElement.textContent = score;
            generateFood();
        }
    }

    function gameOver() {
        clearInterval(gameLoop);
        gameStarted = false;
        startButton.textContent = 'Play Again';
        startButton.style.display = 'block';
    }

    function startGame() {
        if (gameStarted) return;

        // Reset game state
        snake = [{ x: 10, y: 10 }];
        dx = 0;
        dy = 0;
        score = 0;
        scoreElement.textContent = score;
        generateFood();
        gameStarted = true;
        startButton.style.display = 'none';

        // Start game loop
        gameLoop = setInterval(drawGame, 100);
    }

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (!gameStarted) return;

        switch (e.key) {
            case 'ArrowUp':
                if (dy === 1) return; // Prevent reversing
                dx = 0;
                dy = -1;
                break;
            case 'ArrowDown':
                if (dy === -1) return;
                dx = 0;
                dy = 1;
                break;
            case 'ArrowLeft':
                if (dx === 1) return;
                dx = -1;
                dy = 0;
                break;
            case 'ArrowRight':
                if (dx === -1) return;
                dx = 1;
                dy = 0;
                break;
        }
    });

    startButton.addEventListener('click', startGame);

    // Initial render
    clearCanvas();
});
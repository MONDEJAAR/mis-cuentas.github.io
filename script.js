const dino = document.getElementById('dino');
const gameContainer = document.getElementById('game-container');
const scoreDisplay = document.getElementById('score');
const gameOverMessage = document.getElementById('game-over-message');
const restartButton = document.getElementById('restart-button');
let isJumping = false;
let isMovingLeft = false;
let isMovingRight = false;
let score = 0;
let gameIsOver = false;
let ballInterval;

const dinoMoveStep = 10;
const jumpHeight = 300;
const jumpDuration = 1000;

document.addEventListener('keydown', handleKeyDown);
document.addEventListener('keyup', handleKeyUp);
restartButton.addEventListener('click', restartGame);

// Obtén una referencia al botón
const changeBackgroundButton = document.getElementById("change-background-button");

// Agrega un evento de clic al botón
changeBackgroundButton.addEventListener("click", () => {
    // Pide al usuario que ingrese la URL de la imagen
    const imageUrl = prompt("Por favor, ingresa la URL de la imagen de fondo:");

    // Verifica si se proporcionó una URL y actualiza el fondo si es válido
    if (imageUrl) {
        gameContainer.style.backgroundImage = `url('${imageUrl}')`;
        gameContainer.style.backgroundSize = "cover";
        gameContainer.style.backgroundPosition = "center";
    }
});

function handleKeyDown(event) {
    if (gameIsOver) return;

    if (event.keyCode === 32 && !isJumping) {
        isJumping = true;
        dinoJump();

        setTimeout(() => {
            isJumping = false;
        }, jumpDuration);
    } else if (event.keyCode === 37) {
        isMovingLeft = true;
    } else if (event.keyCode === 39) {
        isMovingRight = true;
    }
}

function handleKeyUp(event) {
    if (event.keyCode === 37) {
        isMovingLeft = false;
    } else if (event.keyCode === 39) {
        isMovingRight = false;
    }
}

function dinoJump() {
    let jumpCount = 0;
    const jumpInterval = jumpDuration / jumpHeight;

    const jumpUp = setInterval(() => {
        if (jumpCount >= jumpHeight) {
            clearInterval(jumpUp);
            const jumpDown = setInterval(() => {
                if (jumpCount <= 0) {
                    clearInterval(jumpDown);
                    dino.style.bottom = '0';
                } else {
                    dino.style.bottom = jumpCount + 'px';
                    jumpCount -= 5;
                }
            }, jumpInterval);
        } else {
            dino.style.bottom = jumpCount + 'px';
            jumpCount += 5;
        }
    }, jumpInterval);
}

function moveDino() {
    if (gameIsOver) return;

    const currentPosition = parseInt(getComputedStyle(dino).left);

    if (isMovingLeft && currentPosition > 0) {
        dino.style.left = currentPosition - dinoMoveStep + 'px';
    }

    if (isMovingRight) {
        const gameContainerWidth = parseInt(getComputedStyle(gameContainer).width);
        const dinoWidth = parseInt(getComputedStyle(dino).width);
        if (currentPosition + dinoWidth < gameContainerWidth) {
            dino.style.left = currentPosition + dinoMoveStep + 'px';
        }
    }

    const dinoRect = dino.getBoundingClientRect();
    const balls = document.querySelectorAll('.ball');

    balls.forEach(ball => {
        const ballRect = ball.getBoundingClientRect();

        if (
            dinoRect.left < ballRect.right &&
            dinoRect.right > ballRect.left &&
            dinoRect.top < ballRect.bottom &&
            dinoRect.bottom > ballRect.top
        ) {
            if (!gameIsOver) {
                gameIsOver = true;
                clearInterval(ballInterval);
                showGameOverMessage();
            }
        }
    });

    requestAnimationFrame(moveDino);
}

function showGameOverMessage() {
    gameOverMessage.style.display = 'block';
    document.getElementById('final-score').textContent = score;
}

function restartGame() {
    gameIsOver = false;
    score = 0;
    scoreDisplay.textContent = `PUNTOS: ${score}`;
    gameOverMessage.style.display = 'none';
    removeAllBalls();
    moveDino();
    ballInterval = setInterval(createBall, 2000);
}

function removeAllBalls() {
    const balls = document.querySelectorAll('.ball');
    balls.forEach(ball => ball.remove());
}

function createBall() {
    if (!gameIsOver) {
        score++; // Incrementa el marcador
        scoreDisplay.textContent = `PUNTOS: ${score}`; // Actualiza la visualización del marcador

        const ball = document.createElement('div');
        ball.classList.add('ball');
        ball.style.left = Math.random() * 100 + '%';
        gameContainer.appendChild(ball);

        ball.addEventListener('animationend', () => {
            ball.remove();
        });

        ball.addEventListener('click', () => {
            if (!gameIsOver) {
                score++; // Incrementa el marcador nuevamente
                scoreDisplay.textContent = `PUNTOS: ${score}`; // Actualiza la visualización del marcador
                ball.remove();
            }
        });
    }
}


moveDino();
ballInterval = setInterval(createBall, 2000);
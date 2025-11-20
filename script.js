const boardSize = 600;
const gridSize = 20;
const snakeSize = 20;
const appleSize = 20;
const initialSnakeLength = 3;
let snake;
let apples = [];
let score = 0;
let direction = 'right';
let gameInterval;

function startGame() {
  snake = [{ x: 15, y: 15 }];
  apples = [];
  score = 0;
  direction = 'right';
  updateScore();

  createSnake();
  createApples();
  drawSnake();
  drawApples();

  if (gameInterval) clearInterval(gameInterval);
  gameInterval = setInterval(moveSnake, 100);

	// Получаем ссылку на кнопку
	const restartBtn = document.getElementById('restart-btn');

	// Скрываем кнопку
	restartBtn.style.display = 'none';
}

function createSnake() {
  for (let i = 1; i < initialSnakeLength; i++) {
    snake.push({ x: snake[0].x - i, y: snake[0].y });
  }
}

function createApples() {
  while (apples.length < 5) {
    const apple = generateRandomPosition();
    apples.push(apple);
  }
}

function generateRandomPosition() {
  const x = Math.floor(Math.random() * (boardSize / gridSize));
  const y = Math.floor(Math.random() * (boardSize / gridSize));
  return { x, y };
}

function drawSnake() {
  const gameBoard = document.getElementById('game-board');
  gameBoard.innerHTML = '';

  snake.forEach(segment => {
    const snakeSegment = document.createElement('div');
    snakeSegment.className = 'snake';
    snakeSegment.style.left = `${segment.x * gridSize}px`;
    snakeSegment.style.top = `${segment.y * gridSize}px`;
    gameBoard.appendChild(snakeSegment);
  });
}

function drawApples() {
  const gameBoard = document.getElementById('game-board');

  apples.forEach(apple => {
    const appleElement = document.createElement('div');
    appleElement.className = 'apple';
    appleElement.style.left = `${apple.x * gridSize}px`;
    appleElement.style.top = `${apple.y * gridSize}px`;
    gameBoard.appendChild(appleElement);
  });
}

function moveSnake() {
  const head = Object.assign({}, snake[0]);

  switch (direction) {
    case 'up':
      head.y -= 1;
      break;
    case 'down':
      head.y += 1;
      break;
    case 'left':
      head.x -= 1;
      break;
    case 'right':
      head.x += 1;
      break;
  }

  if (checkCollision(head) || checkBoundaryCollision(head)) {
    endGame();
    return;
  }

  snake.unshift(head);

  const ateApple = checkAppleCollision(head);
  if (ateApple) {
    score += 1;
    updateScore();
    createApples();
  } else {
    snake.pop();
  }

  drawSnake();
  drawApples();
}

function checkCollision(head) {
  return snake.some(segment => segment.x === head.x && segment.y === head.y);
}

function checkBoundaryCollision(head) {
  return (
    head.x < 0 || head.x >= boardSize / gridSize || head.y < 0 || head.y >= boardSize / gridSize
  );
}

function checkAppleCollision(head) {
  const index = apples.findIndex(apple => apple.x === head.x && apple.y === head.y);

  if (index !== -1) {
    apples.splice(index, 1);
    return true;
  }

  return false;
}

function updateScore() {
  document.getElementById('score').innerText = `Score: ${score}`;
}

function endGame() {
  clearInterval(gameInterval);
  alert(`Game Over! Your score is ${score}`);

  // Получаем ссылку на холст
  const gameBoard = document.getElementById('game-board');

  // Очищаем холст
  gameBoard.innerHTML = '';

  // Задаем цвет холсту
  gameBoard.style.backgroundColor = 'white';

	// Получаем ссылку на кнопку
	const restartBtn = document.getElementById('restart-btn');

	// Показываем кнопку
	restartBtn.style.display = 'block';
}

document.addEventListener('keydown', function (event) {
  switch (event.key) {
    case 'ArrowUp':
      if (direction !== 'down') direction = 'up';
      break;
    case 'ArrowDown':
      if (direction !== 'up') direction = 'down';
      break;
    case 'ArrowLeft':
      if (direction !== 'right') direction = 'left';
      break;
    case 'ArrowRight':
      if (direction !== 'left') direction = 'right';
      break;
  }
});

startGame();
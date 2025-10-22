const buttonColors = ["green", "red", "yellow", "blue"];
let gamePattern = [];
let userClickedPattern = [];
let started = false;
let level = 0;
let score = 0;


const levelTitle = document.getElementById("levelTitle");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", startGame);
const scoreDisplay = document.getElementById("score");
score = 0;
scoreDisplay.textContent = "Score: " + score;
score = level - 1; // increase score as level increases
scoreDisplay.textContent = "Score: " + score;


function startGame() {
  if (!started) {
    level = 0;
    gamePattern = [];
    started = true;
    startBtn.textContent = "Restart";
    nextSequence();
  }
}

function nextSequence() {
  userClickedPattern = [];
  level++;
  levelTitle.textContent = "Level " + level;

  let randomNumber = Math.floor(Math.random() * 4);
  let randomChosenColor = buttonColors[randomNumber];
  gamePattern.push(randomChosenColor);

  flashButton(randomChosenColor);
}

function flashButton(color) {
  const btn = document.getElementById(color);
  btn.classList.add("flash");
  setTimeout(() => btn.classList.remove("flash"), 300);
}

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", function() {
    if (!started) return;

    let userChosenColor = this.id;
    userClickedPattern.push(userChosenColor);
    flashButton(userChosenColor);
    checkAnswer(userClickedPattern.length - 1);
  });
});

function checkAnswer(currentLevel) {
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(nextSequence, 1000);
    }
  } else {
    gameOver();
  }
}

function gameOver() {
  levelTitle.textContent = "Game Over 😢! Press Start to Try Again";
  document.body.style.background = "#e74c3c";
  setTimeout(() => {
    document.body.style.background = "linear-gradient(to right, #74ebd5, #ACB6E5)";
  }, 500);
  started = false;
}

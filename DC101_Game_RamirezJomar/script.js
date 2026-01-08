const words = [
  "html", "css", "javascript", "browser", "frontend",
  "developer", "function", "variable", "object", "array",
  "java", "python", "ruby", "swift", "kotlin",
  "react", "angular", "vue", "laravel", "django",
  "mongodb", "mysql", "postgres", "sqlite", "firebase",
  "git", "github", "gitlab", "bitbucket", "version control",
  "algorithm", "data structure", "oop", "functional programming",
  "debugging", "testing", "deployment", "production", "development",
  "server", "client", "api", "rest", "graphql",
  "security", "authentication", "authorization", "encryption", "decryption",
  "network", "protocol", "http", "https", "tcp/ip",
  "cloud", "aws", "azure", "google cloud", "heroku",
  "docker", "container", "kubernetes", "devops", "ci/cd"
];


let currentWord = null;
let score = 0;
let lives = 3;
let speed = 1.2;
let interval;
let highScore = localStorage.getItem("typingHighScore") || 0;
let level = 1;


const gameArea = document.getElementById("game-area");
const input = document.getElementById("word-input");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const startBtn = document.getElementById("start-btn");
const highScoreEl = document.getElementById("highScore");
const levelEl = document.getElementById("level");


function randomWord() {
  return words[Math.floor(Math.random() * words.length)];
}


function createWord() {
  const wordEl = document.createElement("div");
  wordEl.className = "word";
  wordEl.textContent = randomWord();
  wordEl.style.top = "0px";
  gameArea.appendChild(wordEl);
  currentWord = wordEl;
}


function moveWord() {
  let top = 0;
  interval = setInterval(() => {
    if (!currentWord) return;
    top += speed;
    currentWord.style.top = top + "px";

    if (top > gameArea.clientHeight - 30) {
      missWord();
    }
  }, 20);
}


function missWord() {
  clearInterval(interval);
  gameArea.removeChild(currentWord);
  currentWord = null;
  lives--;
  livesEl.textContent = lives;

  if (lives === 0) {
    endGame();
  } else {
    createWord();
    moveWord();
  }
}


function endGame() {
  clearInterval(interval);
  alert("Game Over! Final Score: " + score);
  if (score > highScore) {
    highScore = score;
    localStorage.setItem("typingHighScore", highScore);
    highScoreEl.textContent = highScore;
  }
  score = 0;
  lives = 3;
  speed = 1.2;
  level = 1;
  scoreEl.textContent = score;
  livesEl.textContent = lives;
  levelEl.textContent = level;
  gameArea.innerHTML = "";
  currentWord = null;
  input.disabled = true;
}


function startGame() {
  score = 0;
  lives = 3;
  speed = 1.2;
  level = 1;
  scoreEl.textContent = score;
  livesEl.textContent = lives;
  levelEl.textContent = level;
  gameArea.innerHTML = "";
  input.disabled = false;
  input.focus();
  createWord();
  moveWord();
}


startBtn.addEventListener("click", startGame);


input.addEventListener("input", () => {
  if (currentWord && input.value === currentWord.textContent) {
    score++;
    scoreEl.textContent = score;
    gameArea.removeChild(currentWord);
    currentWord = null;
    clearInterval(interval);
    input.value = "";
    createWord();
    moveWord();
    speed += 0.1;
    if (score % 10 === 0) {
      level++;
      levelEl.textContent = level;
    }
  }
});
// ===== Page elements =====
const rangeText = document.getElementById("range");
const attemptsText = document.getElementById("attempts");
const scoreText = document.getElementById("score");
const message = document.getElementById("message");
const guessForm = document.getElementById("guessForm");
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const restartButton = document.getElementById("restartButton");
const playAgainButton = document.getElementById("playAgainButton");
const levelButtons = document.querySelectorAll(".level-button");

// ===== Game memory =====
let level = levels.easy;
let secret = 0;
let attempts = 0;
let score = 0;

// Show a hint. The type ("high", "low", "win", "lose") sets the colour
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

// Turn guessing on or off
function lockGame(locked) {
    guessInput.disabled = locked;
    guessButton.disabled = locked;
    playAgainButton.hidden = !locked;
}
// Begin a new round on the current level
function startRound()  {
    secret = getSecretNumber(level);
    attempts = level.attempts;
    rangeText.textContent = level.min + " - " + level.max;
    attemptsText.textContent = attempts;
    scoreText.textContent = score;
    guessInput.value = "";
    lockGame(false);
    showMessage("Guess a number from " + level.min + " to " + level.max + "!", "");
}

// Run when the player submits a guess
function checkGuess(event) {
    event.preventDefault(); // stop the page from reloading
    const text = guessInput.value;
    const guess = Number(text);
    // A bad guess does not cost an attempt
    if (text === "" || !Number.isInteger(guess) || guess < level.min || guess > level.max) {
        showMessage("Enter a whole number from " + level.min + " to " + level.max + ".", "");
        return;
    }
    attempts = attempts - 1;
    attemptsText.textContent = attempts;
    if (guess === secret) {
        score = score + getScore(level, attempts);
        scoreText.textContent = score;
        showMessage("🏆 Victory! The number was " + secret + ".", "win");
        lockGame(true);
    }
    else if (attempts === 0) {
        showMessage("💀 Game over! The number was " + secret + ".", "lose");
        lockGame(true);
    }
    else if (guess > secret) {
        showMessage("⬆️ " + guess + " is too high!", "high");
        guessInput.value = "";
    }
    else {
        showMessage("⬇️ " + guess + " is too low!", "low");
        guessInput.value = "";
    }
}
// Switch level when a level button is clicked
function chooseLevel(event) {
    const clicked = event.currentTarget;
    level = levels[clicked.dataset.level];
    levelButtons.forEach(function (button) {
        button.classList.remove("active");
    });
    clicked.classList.add("active");
    startRound();
}
// Start over: the score goes back to zero
function restartGame() {
    score = 0;
    startRound();
}
// ===== Connect actions to functions =====
guessForm.addEventListener("submit", checkGuess);
restartButton.addEventListener("click", restartGame);
playAgainButton.addEventListener("click", startRound); // keeps the score
levelButtons.forEach(function (button) {
    button.addEventListener("click", chooseLevel);
});

startRound();
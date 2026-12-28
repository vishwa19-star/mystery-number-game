// Settings for each level
const levels = {
    easy:   { name: "Easy",   min: 1, max: 50,  attempts: 8, points: 100 },
    medium: { name: "Medium", min: 1, max: 100, attempts: 7, points: 200 },
    hard:   { name: "Hard",   min: 1, max: 200, attempts: 8, points: 300 }
};

// Pick a random whole number from min to max
function getSecretNumber(level) {
    const count = level.max - level.min + 1;
    return Math.floor(Math.random() * count) + level.min;
}
// Level points plus 10 for every unused attempt
function getScore(level, attemptsLeft) {
    return level.points + attemptsLeft * 10;
}
let secretNumber;
let attempts;
let maxAttempts = 7;
let gameOver = false;
let guesses = [];

function startGame() {
secretNumber = Math.floor(Math.random() * 100) + 1;
attempts = 0;
gameOver = false;
guesses = [];

document.getElementById("guessInput").value = "";
document.getElementById("guessInput").disabled = false;
document.getElementById("guessBtn").disabled = false;

document.getElementById("message").textContent =
"O‘yinni boshlang! 🎮";

document.getElementById("hint").textContent =
"Men 1 dan 100 gacha son o‘yladim.";

document.getElementById("attemptText").textContent =
"Urinish: 0 / 7";

document.getElementById("historyText").textContent =
"Hali taxmin kiritilmadi.";

updateDots();
}

function checkGuess() {
if (gameOver) return;

let input = document.getElementById("guessInput");
let guess = Number(input.value);

if (input.value.trim() === "" ||
!Number.isInteger(guess) ||
guess < 1 || guess > 100) {

document.getElementById("message").textContent =
"⚠️ Noto‘g‘ri son!";

document.getElementById("hint").textContent =
"1 dan 100 gacha butun son kiriting.";

return;
}

attempts++;
guesses.push(guess);

let message = document.getElementById("message");
let hint = document.getElementById("hint");

if (guess === secretNumber) {

message.textContent = "🎉 Tabriklayman! Siz topdingiz!";
hint.textContent =
"Yashirin son: " + secretNumber;

gameOver = true;

} else if (guess < secretNumber) {

message.textContent = "⬆️ Kattaroq son!";
hint.textContent = "Siz o‘ylagan son kichikroq.";

} else {

message.textContent = "⬇️ Kichikroq son!";
hint.textContent = "Siz o‘ylagan son kattaroq.";
}

document.getElementById("attemptText").textContent =
"Urinish: " + attempts + " / 7";

document.getElementById("historyText").textContent =
guesses.join(" • ");

updateDots();

if (!gameOver && attempts === maxAttempts) {

message.textContent = "😔 Afsus! Urinishlar tugadi.";

hint.textContent =
"Yashirin son: " + secretNumber;

gameOver = true;
}

if (gameOver) {
input.disabled = true;
document.getElementById("guessBtn").disabled = true;
}

input.value = "";
}

function updateDots() {
let dots = document.querySelectorAll(".dots span");

dots.forEach((dot, index) => {
if (index < attempts) {
dot.classList.add("used");
} else {
dot.classList.remove("used");
}
});
}

function restartGame() {
startGame();
}

document.getElementById("guessInput").addEventListener(
"keydown",
function(event) {
if (event.key === "Enter") {
checkGuess();
}
}
);

startGame();
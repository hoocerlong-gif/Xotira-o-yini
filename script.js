const symbols = [
    "🍎", "🍌", "🍇", "🍓",
    "🍒", "🍉", "🍍", "🥝"
];

let firstCard = null;
let secondCard = null;
let lock = false;
let attempts = 0;
let found = 0;

const cardsBox = document.getElementById("cards");

function restartGame() {

    let cards = [...symbols, ...symbols];

    cards.sort(() => Math.random() - 0.5);

    firstCard = null;
    secondCard = null;
    lock = false;
    attempts = 0;
    found = 0;

    document.getElementById("attempts").textContent = 0;
    document.getElementById("found").textContent = 0;
    document.getElementById("message").textContent = "";

    cardsBox.innerHTML = "";

    cards.forEach(symbol => {

        const card = document.createElement("button");

        card.className = "card";
        card.textContent = "?";
        card.dataset.symbol = symbol;

        card.addEventListener("click", function() {
            openCard(card);
        });

        cardsBox.appendChild(card);
    });
}

function openCard(card) {

    if (lock) return;
    if (card.classList.contains("open")) return;
    if (card.classList.contains("matched")) return;

    card.textContent = card.dataset.symbol;
    card.classList.add("open");

    if (firstCard === null) {
        firstCard = card;
        return;
    }

    secondCard = card;
    attempts++;

    document.getElementById("attempts").textContent = attempts;

    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        firstCard = null;
        secondCard = null;

        found++;

        document.getElementById("found").textContent = found;

        if (found === 8) {
            document.getElementById("message").textContent =
                "🎉 Tabriklaymiz! Siz yutdingiz!";
        }

    } else {

        lock = true;

        setTimeout(() => {

            firstCard.textContent = "?";
            secondCard.textContent = "?";

            firstCard.classList.remove("open");
            secondCard.classList.remove("open");

            firstCard = null;
            secondCard = null;

            lock = false;

        }, 900);
    }
}

restartGame();
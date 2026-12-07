// Elemente aus der Seite auswählen
const wordDisplay = document.querySelector(".word-display");
const guessesText = document.querySelector(".guesses-text");
const keyboardDiv = document.querySelector(".keyboard");
const hangmanImage = document.querySelector(".hangman-box img");
const gameModal = document.querySelector(".game-modal");
const playAgainBtn = gameModal.querySelector("button");

// Spielvariablen
let currentWord, correctLetters, wrongGuessCount;
const maxGuesses = 6;

// Funktion zum Zurücksetzen des Spiels
function resetGame() {
    correctLetters = [];
    wrongGuessCount = 0;
    hangmanImage.src = "images/hangman-0.svg";
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;
    // leere Buchstabenfelder erstellen
    wordDisplay.innerHTML = currentWord.split("").map(() => `<li class="letter"></li>`).join("");
    // Tastatur-Buttons aktivieren
    keyboardDiv.querySelectorAll("button").forEach(btn => btn.disabled = false);
    // Game Modal verstecken
    gameModal.classList.remove("show");
}

function getRandomWord() { 
    // zufälliges Wort + Hinweis aus wordList holen
    const randomIndex = Math.floor(Math.random() * wordList.length);
    const { word, hint } = wordList[randomIndex];
    currentWord = word;
    document.querySelector(".hint-text b").innerText = hint;
    resetGame();
}

// Funktion zum Überprüfen des Spielstands
function gameOver(isVictory) {
    // Spiel Modal anzeigen
const modalTitle = isVictory ? "Richtiges Wort gefunden!" : "Das richtige Wort war:";
gameModal.querySelector("img").src = `images/${isVictory ? 'victory' : 'lost'}.gif`;
gameModal.querySelector("h4").innerText = isVictory ? 'Gratuliere!' : 'GameOver!';
gameModal.querySelector("p").innerHTML = `${modalTitle} <b>${currentWord}</b>`;
gameModal.classList.add("show");
}

// Funktion zum Initialisieren des Spiels
for (let i = 97; i <= 122; i++) {
    const button = document.createElement("button");
    button.innerText = String.fromCharCode(i);
    keyboardDiv.appendChild(button);
    // Buchstaben-Button Event Listener
    button.addEventListener("click", (e) => initGame(e.target, String.fromCharCode(i)));
}


function initGame(button, clickedLetter) {
    // Buchstaben-Button deaktivieren
    button.disabled = true;

    if (currentWord.includes(clickedLetter)) {

        // Richtige Buchstaben aktualisieren
        [...currentWord].forEach((letter, index) => {
            if (letter === clickedLetter) {

                if (!correctLetters.includes(letter)) {
                    correctLetters.push(letter);
                }

                wordDisplay.querySelectorAll("li")[index].innerText = letter;
                wordDisplay.querySelectorAll("li")[index].classList.add("Geschätzt");
            }
        });

    } else {
        // Fehlversuche zählen
        wrongGuessCount++;

        hangmanImage.src = `images/hangman-${wrongGuessCount}.svg`;
    }

    // Fehlversuche anzeigen
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;

    // Überprüfen, ob das Spiel verloren wurde
    if (wrongGuessCount === maxGuesses) {
        return gameOver(false);
    }

    // Überprüfen, ob das Spiel gewonnen wurde
    if (correctLetters.length === [...new Set(currentWord)].length) {
        return gameOver(true);
    }
}


// Spiel starten
getRandomWord();

// event listener für den "Play Again" Button
playAgainBtn.addEventListener("click", getRandomWord);

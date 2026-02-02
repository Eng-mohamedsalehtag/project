const words = {
  animals: ["elephant", "tiger", "monkey"],
  countries: ["egypt", "france", "germany"],
  programming: ["javascript", "react", "backend"],
};

const categoryEl = document.getElementById("category");
const wordEl = document.getElementById("word");
const wrongLettersEl = document.getElementById("wrong-letters");
const remainingLettersEl = document.getElementById("remaining-letters");
const popup = document.getElementById("popup-container");
const finalMessage = document.getElementById("final-message");
const playBtn = document.getElementById("play-button");
const notification = document.getElementById("notification-container");
const figureParts = document.querySelectorAll(".figure-part");
const keyboardEl = document.getElementById("keyboard");

let selectedWord = "";
let correctLetters = [];
let wrongLetters = [];

function startGame() {
  const categories = Object.keys(words);
  const category = categories[Math.floor(Math.random() * categories.length)];

  categoryEl.innerText = category;
  selectedWord =
    words[category][Math.floor(Math.random() * words[category].length)];

  correctLetters = [];
  wrongLetters = [];
  popup.style.display = "none";
  popup.classList.remove("win");

  updateWord();
  updateWrongLetters();
  updateFigure();
  createKeyboard();
}

function updateWord() {
  wordEl.innerHTML = selectedWord
    .split("")
    .map(
      (letter) =>
        `<span class="letter">${
          correctLetters.includes(letter) ? letter : ""
        }</span>`,
    )
    .join("");

  // حساب الحروف المتبقية
  const uniqueLetters = [...new Set(selectedWord.split(""))];
  remainingLettersEl.innerText = uniqueLetters.length - correctLetters.length;

  // ✅ شرط الفوز الصح
  if (uniqueLetters.every((letter) => correctLetters.includes(letter))) {
    popup.classList.add("win");
    finalMessage.innerHTML = `
      🎉 <br>
      <strong>You Win!</strong><br>
      The word was <b>${selectedWord}</b>
    `;
    popup.style.display = "flex";
  }
}

function updateWrongLetters() {
  wrongLettersEl.innerHTML = wrongLetters.join(" ");

  if (wrongLetters.length === figureParts.length) {
    finalMessage.innerHTML = `💀 You Lost! <br> Word: <b>${selectedWord}</b>`;
    popup.style.display = "flex";
  }
}

function updateFigure() {
  figureParts.forEach((part, index) => {
    part.style.display = index < wrongLetters.length ? "block" : "none";
  });
}

function showNotification() {
  notification.classList.add("show");
  setTimeout(() => notification.classList.remove("show"), 1500);
}

function handleGuess(letter, btn) {
  if (correctLetters.includes(letter) || wrongLetters.includes(letter)) {
    showNotification();
    return;
  }

  if (selectedWord.includes(letter)) {
    correctLetters.push(letter);
    btn.classList.add("correct");
    btn.disabled = true;
    updateWord();
  } else {
    wrongLetters.push(letter);
    btn.classList.add("wrong");
    btn.disabled = true;
    updateWrongLetters();
    updateFigure();
  }
}

function createKeyboard() {
  keyboardEl.innerHTML = "";
  for (let i = 65; i <= 90; i++) {
    const btn = document.createElement("button");
    btn.innerText = String.fromCharCode(i);
    btn.onclick = () => handleGuess(btn.innerText.toLowerCase(), btn);
    keyboardEl.appendChild(btn);
  }
}

window.addEventListener("keydown", (e) => {
  if (e.key >= "a" && e.key <= "z") {
    const btn = [...keyboardEl.children].find(
      (b) => b.innerText.toLowerCase() === e.key,
    );
    if (btn) handleGuess(e.key, btn);
  }
});

playBtn.addEventListener("click", startGame);

startGame();

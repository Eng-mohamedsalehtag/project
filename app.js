// WORDS OBJECT
var words = {
  animals: ["elephant", "tiger", "monkey"],
  countries: ["egypt", "france", "germany"],
  programming: ["javascript", "react", "backend"],
};

// DOM ELEMENTS
var categoryEl = document.getElementById("category");
var wordEl = document.getElementById("word");
var wrongLettersEl = document.getElementById("wrong-letters");
var remainingLettersEl = document.getElementById("remaining-letters");
var popup = document.getElementById("popup-container");
var finalMessage = document.getElementById("final-message");
var playBtn = document.getElementById("play-button");
var notification = document.getElementById("notification-container");
var figureParts = document.querySelectorAll(".figure-part");
var keyboardEl = document.getElementById("keyboard");
var changeWordBtn = document.getElementById("change-word");

// GAME STATE
var selectedWord = "";
var correctLetters = [];
var wrongLetters = [];

// START GAME
function startGame() {
  var categories = Object.keys(words);
  var category = categories[Math.floor(Math.random() * categories.length)];

  categoryEl.innerText = category;

  var categoryWords = words[category];
  selectedWord =
    categoryWords[Math.floor(Math.random() * categoryWords.length)];

  selectedWord = selectedWord.toLowerCase();

  correctLetters = [];
  wrongLetters = [];

  popup.style.display = "none";
  popup.className = popup.className.replace(" win", "");

  updateWord();
  updateWrongLetters();
  updateFigure();
  createKeyboard();
}

// UPDATE WORD
function updateWord() {
  var displayWord = "";
  var uniqueLetters = [];

  for (var i = 0; i < selectedWord.length; i++) {
    var letter = selectedWord[i];

    if (uniqueLetters.indexOf(letter) === -1) {
      uniqueLetters.push(letter);
    }

    if (correctLetters.indexOf(letter) !== -1) {
      displayWord += '<span class="letter">' + letter + "</span>";
    } else {
      displayWord += '<span class="letter"></span>';
    }
  }

  wordEl.innerHTML = displayWord;
  remainingLettersEl.innerText = uniqueLetters.length - correctLetters.length;

  // WIN CONDITION
  var win = true;
  for (var j = 0; j < uniqueLetters.length; j++) {
    if (correctLetters.indexOf(uniqueLetters[j]) === -1) {
      win = false;
      break;
    }
  }

  if (win) {
    popup.className += " win";
    finalMessage.innerHTML =
      "🎉<br><strong>You Win!</strong><br>The word was <b>" +
      selectedWord +
      "</b>";
    popup.style.display = "flex";
    disableKeyboard();
  }
}

// UPDATE WRONG LETTERS
function updateWrongLetters() {
  wrongLettersEl.innerHTML = wrongLetters.join(" ");

  if (wrongLetters.length === figureParts.length) {
    finalMessage.innerHTML =
      "💀 You Lost! <br> Word: <b>" + selectedWord + "</b>";
    popup.style.display = "flex";
    disableKeyboard();
  }
}

// UPDATE FIGURE
function updateFigure() {
  for (var i = 0; i < figureParts.length; i++) {
    figureParts[i].style.display = i < wrongLetters.length ? "block" : "none";
  }
}

// NOTIFICATION
function showNotification() {
  notification.className += " show";
  setTimeout(function () {
    notification.className = notification.className.replace(" show", "");
  }, 1500);
}

// HANDLE GUESS
function handleGuess(letter, btn) {
  if (
    correctLetters.indexOf(letter) !== -1 ||
    wrongLetters.indexOf(letter) !== -1
  ) {
    showNotification();
    return;
  }

  if (selectedWord.indexOf(letter) !== -1) {
    correctLetters.push(letter);
    btn.className += " correct";
    btn.disabled = true;
    updateWord();
  } else {
    wrongLetters.push(letter);
    btn.className += " wrong";
    btn.disabled = true;
    updateWrongLetters();
    updateFigure();
  }
}

// CREATE KEYBOARD
function createKeyboard() {
  keyboardEl.innerHTML = "";

  for (var i = 65; i <= 90; i++) {
    (function () {
      var btn = document.createElement("button");
      var letter = String.fromCharCode(i);

      btn.innerText = letter;
      btn.onclick = function () {
        handleGuess(letter.toLowerCase(), btn);
      };

      keyboardEl.appendChild(btn);
    })();
  }
}

// DISABLE KEYBOARD
function disableKeyboard() {
  var buttons = keyboardEl.children;
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
  }
}

// KEYBOARD INPUT
window.addEventListener("keydown", function (e) {
  if (e.key >= "a" && e.key <= "z") {
    var buttons = keyboardEl.children;
    for (var i = 0; i < buttons.length; i++) {
      if (buttons[i].innerText.toLowerCase() === e.key) {
        handleGuess(e.key, buttons[i]);
        break;
      }
    }
  }
});

// PLAY AGAIN
playBtn.addEventListener("click", startGame);

// INIT
startGame();
//btn change word
changeWordBtn.addEventListener("click", startGame);

// Words for each row (the correct guesses)
const words = [
  "CINTA",
  "CINTA",
  "CINTA",
  "CINTA",
  "CINTA"
];

// Messages with GIFs that appear after each guess
const messages = [
  "<img src='https://media.giphy.com/media/kudIERso2pFiE/giphy.gif' alt='heart'><p>WFH Kei</p>",
  "<img src='https://media.giphy.com/media/m2SlpxfryqLgQ/giphy.gif' alt='heartbeats'><p>When I tell you no</p>",
  "<img src='https://media.giphy.com/media/NBsb2nSjwK33a/giphy.gif' alt='present'><p>'Lets go to the gym'</p><p>You:</p>",
  "<img src='https://media.giphy.com/media/g0qNCh6v2oGjqUm1St/giphy.gif' alt='kiss'><p>My POV everytime I tuck you in and go home</p>",
  "<img class='last-gif' src='https://media.giphy.com/media/Fu3OjBQiCs3s0ZuLY3/giphy.gif' alt='engagement ring'><p>I love every version of you :)</p><p>Will you be my Valentine? 🌸</p>"
];

const board = document.getElementById("board");
const messageBox = document.getElementById("message");

let currentRow = 0;
let currentCol = 0;
let isGameOver = false;

// Build empty board
for (let i = 0; i < 5; i++) {
  const row = document.createElement("div");
  row.className = "row";

  for (let j = 0; j < 5; j++) {
    const tile = document.createElement("div");
    tile.className = "tile";
    row.appendChild(tile);
  }

  board.appendChild(row);
}

document.addEventListener("keydown", handleKey);

function handleKey(e) {
  if (isGameOver) return;

  const row = board.children[currentRow];

  if (/^[a-zA-Z]$/.test(e.key)) {
    if (currentCol < 5) {
      row.children[currentCol].textContent = e.key.toUpperCase();
      currentCol++;
    }
  }

  if (e.key === "Backspace") {
    if (currentCol > 0) {
      currentCol--;
      row.children[currentCol].textContent = "";
    }
  }

  if (e.key === "Enter") {
    if (currentCol === 5) {
      lockRow();
    }
  }
}

function lockRow() {
  const row = board.children[currentRow];
  const targetWord = words[currentRow];
  const typedWord = getTypedWord(row);

  for (let i = 0; i < 5; i++) {
    const tile = row.children[i];
    const letter = typedWord[i];

    if (letter === targetWord[i]) {
      tile.classList.add("correct");
    } else if (targetWord.includes(letter)) {
      tile.classList.add("present");
    } else {
      tile.classList.add("absent");
    }
  }

  messageBox.innerHTML = messages[currentRow];

  currentRow++;
  currentCol = 0;

  if (currentRow === 5) {
    isGameOver = true;
  }
}

function getTypedWord(row) {
  let word = "";
  for (let i = 0; i < 5; i++) {
    word += row.children[i].textContent;
  }
  return word;
}

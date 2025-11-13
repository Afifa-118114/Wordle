// Wrap everything in DOMContentLoaded to ensure HTML is fully loaded
window.addEventListener("DOMContentLoaded", () => {
  // ------------------- WORD LISTS -------------------
  const words4 = [
    "HTML",
    "NODE",
    "JAVA",
    "BYTE",
    "EDIT",
    "VIEW",
    "CODE",
    "DATA",
    "DROP",
    "LOOP",
    "FILE",
    "ICON",
    "SCAN",
    "PORT",
    "LINK",
    "HOST",
    "PATH",
    "SYNC",
    "FLAG",
    "CLIP",
    "EXIT",
    "SAVE",
    "TEXT",
    "READ",
    "POST",
    "BASE",
    "ELSE",
    "LONG",
    "AJAX",
    "JSON",
    "PUSH",
    "SORT",
    "NULL",
    "VOID",
    "GOTO",
    "MERN",
    "LIST",
    "GRID",
    "SPAN",
    "FLEX",
    "CARD",
    "TRIM",
    "THIS",
    "REPL",
    "HEAD",
    "META",
    "FONT",
  ];

  const words5 = [
    "INPUT",
    "ARRAY",
    "FETCH",
    "DEBUG",
    "LOGIC",
    "STACK",
    "REACT",
    "TOKEN",
    "INDEX",
    "MODAL",
    "EVENT",
    "LOGIN",
    "ROUTE",
    "CLICK",
    "STYLE",
    "SCOPE",
    "FLOAT",
    "SHIFT",
    "MERGE",
    "QUICK",
    "BLOCK",
    "QUERY",
    "FRAME",
    "ALERT",
    "RETRY",
    "CACHE",
    "BUILD",
    "WHILE",
    "CLASS",
    "SUPER",
    "PARSE",
    "BREAK",
    "SHORT",
    "THROW",
    "ERROR",
    "RADIO",
    "PIXEL",
    "PRINT",
    "ASYNC",
    "AWAIT",
    "QUEUE",
    "CONST",
    "VALUE",
    "ALIGN",
    "HOVER",
    "UNARY",
  ];

  const words6 = [
    "SCRIPT",
    "SERVER",
    "OBJECT",
    "EDITOR",
    "MODULE",
    "BUTTON",
    "WINDOW",
    "EXPORT",
    "IMPORT",
    "OUTPUT",
    "BUFFER",
    "FORMAT",
    "GLOBAL",
    "HANDLE",
    "INLINE",
    "RENDER",
    "STRING",
    "UPLOAD",
    "GITHUB",
    "BINARY",
    "INSERT",
    "SCROLL",
    "SWITCH",
    "FRAME",
    "DEPLOY",
    "RETURN",
    "BUBBLE",
    "NESTED",
    "METHOD",
    "SYNTAX",
    "PUBLIC",
    "STATIC",
    "GETTER",
    "SETTER",
    "ANCHOR",
    "PSEUDO",
  ];

  const wordsByLength = { 4: words4, 5: words5, 6: words6 };

  // ------------------- VARIABLES -------------------
  let selectedWord = "";
  let wordLength = 5;
  let maxAttempts = 5;
  let currentAttempt = 0;

  // ------------------- ELEMENTS -------------------
  const startBtn = document.getElementById("startGame");
  const submitBtn = document.getElementById("submitGuess");
  const guessInput = document.getElementById("userGuess");
  const message = document.getElementById("message");
  const gameBoard = document.getElementById("gameBoard");
  const setupArea = document.getElementById("setupArea");
  const gameArea = document.getElementById("gameArea");
  const leaveBtn = document.getElementById("leaveGame");
  const playAgainBtn = document.getElementById("playAgain");

  const leaveMsg = document.getElementById("leaveMsg");
  const confirmLeaveBtn = document.getElementById("confirmLeave");
  const cancelLeaveBtn = document.getElementById("cancelLeave");

  const modal = document.getElementById("rulesModal");
  const btnRules = document.getElementById("Rules");
  const spanClose = document.querySelector(".close");

  // ------------------- FUNCTIONS -------------------

  function startNewGame() {
    wordLength = parseInt(document.getElementById("wordLength").value);
    maxAttempts = wordLength;
    currentAttempt = 0;

    const wordList = wordsByLength[wordLength];
    selectedWord =
      wordList[Math.floor(Math.random() * wordList.length)].toUpperCase();

    guessInput.value = "";
    guessInput.setAttribute("maxlength", wordLength);
    guessInput.disabled = false;
    submitBtn.disabled = false;
    playAgainBtn.style.display = "none";

    message.textContent = "";
    renderEmptyBoard();

    gameArea.style.display = "block";
    setupArea.style.display = "none";

    console.log("🎯 Selected word:", selectedWord);
  }

  function handleGuess() {
    if (!selectedWord) {
      message.textContent = "Please start a new game first.";
      return;
    }

    if (currentAttempt >= maxAttempts) {
      message.textContent = `⚠️ No attempts left. The word was ${selectedWord}.`;
      endGame();
      return;
    }

    const guess = guessInput.value.toUpperCase();
    if (guess.length !== wordLength) {
      message.textContent = `Please enter a ${wordLength}-letter word.`;
      return;
    }

    fillGuess(guess);
    currentAttempt++;

    if (guess === selectedWord) {
      message.textContent = `🎉 Correct! You guessed it in ${currentAttempt} attempt(s)!`;
      endGame();
    } else if (currentAttempt === maxAttempts) {
      message.textContent = `❌ Game Over! The word was ${selectedWord}.`;
      endGame();
    } else {
      message.textContent = `❌ Try again! Attempts left: ${
        maxAttempts - currentAttempt
      }`;
      shakeRow(document.getElementById(`row-${currentAttempt - 1}`));
    }

    guessInput.value = "";
  }

  function renderEmptyBoard() {
    gameBoard.innerHTML = "";
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const row = document.createElement("div");
      row.classList.add("row");
      row.id = `row-${attempt}`;

      for (let i = 0; i < wordLength; i++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        row.appendChild(cell);
      }

      gameBoard.appendChild(row);
    }
  }

  function fillGuess(guess) {
    const row = document.getElementById(`row-${currentAttempt}`);
    for (let i = 0; i < wordLength; i++) {
      const cell = row.children[i];
      cell.textContent = guess[i];
      if (guess[i] === selectedWord[i]) {
        cell.classList.add("correct");
      } else if (selectedWord.includes(guess[i])) {
        cell.classList.add("present");
      } else {
        cell.classList.add("absent");
      }
    }
  }

  function endGame() {
    guessInput.disabled = true;
    submitBtn.disabled = true;
    playAgainBtn.style.display = "inline-block";
    leaveBtn.style.display = "none"; // Hide leave button when game ends
  }

  function resetToStart() {
    selectedWord = "";
    currentAttempt = 0;
    gameArea.style.display = "none";
    setupArea.style.display = "block";
    guessInput.value = "";
    message.textContent = "";
    playAgainBtn.style.display = "none";
    leaveBtn.style.display = "inline-block"; // Show leave button again
  }

  function leaveGame() {
    leaveMsg.style.display = "block";
  }

  function shakeRow(row) {
    if (!row) return;
    row.style.animation = "shake 0.3s";
    setTimeout(() => (row.style.animation = ""), 300);
  }

  // ------------------- EVENT LISTENERS -------------------
  startBtn.addEventListener("click", startNewGame);
  submitBtn.addEventListener("click", handleGuess);
  guessInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleGuess();
  });

  leaveBtn.addEventListener("click", leaveGame);
  playAgainBtn.addEventListener("click", resetToStart);

  confirmLeaveBtn.addEventListener("click", () => {
    leaveMsg.style.display = "none";
    resetToStart();
  });

  cancelLeaveBtn.addEventListener("click", () => {
    leaveMsg.style.display = "none";
  });

  btnRules.onclick = () => (modal.style.display = "block");
  spanClose.onclick = () => (modal.style.display = "none");
  window.onclick = (event) => {
    if (event.target == modal) modal.style.display = "none";
  };
});

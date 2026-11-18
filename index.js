function Gameboard() {
  const rows = 3;
  const cols = 3;
  const board = [];

  const playCell = (x, y, playerToken) => {
    if (board[x][y].getState() !== "") {
      console.error(
        `Invalid move! (${x}, ${y}) is already occupied by ${board[x][y].getState()}!`,
      );
      return false;
    }

    board[x][y].changeState(playerToken);
    return true;
  };

  const getBoard = () => board;

  const printBoard = () => {
    const printedBoard = board.map((row) => row.map((c) => c.getState()));
    console.log(printedBoard);
  };

  const resetBoard = () => {
    for (let i = 0; i < rows; i++) {
      board[i] = [];
      for (let j = 0; j < cols; j++) {
        board[i].push(Cell());
      }
    }
  };

  resetBoard();
  return { playCell, getBoard, printBoard, resetBoard };
}

function Cell() {
  let state = "";

  const changeState = (newState) => {
    state = newState;
  };

  const getState = () => state;

  return { changeState, getState };
}

function GameManager(player1 = "Player1", player2 = "Player2") {
  const players = [
    { id: 0, name: player1, token: "O", score: 0 },
    { id: 1, name: player2, token: "X", score: 0 },
  ];
  const gameboard = Gameboard();

  let currentPlayer = players[0];

  const printTurn = () => {
    console.log(`It's ${currentPlayer.name} (${currentPlayer.token}) turn!`);
    gameboard.printBoard();
  };

  const switchCurrentPlayer = () => {
    currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
  };

  const playTurn = (x, y) => {
    const valid = gameboard.playCell(x, y, currentPlayer.token);

    if (valid) switchCurrentPlayer();
    printTurn();
    const winner = checkWin();
    if (winner && winner !== "DRAW") {
      winner.score++;
    }
    return winner;
  };

  const getPlayers = () => players;

  const getCurrentPlayer = () => currentPlayer;

  const checkWin = () => {
    const boardStates = gameboard
      .getBoard()
      .map((r) => r.map((c) => c.getState()));

    // check diagonal
    if (
      boardStates[0][0] !== "" &&
      boardStates[0][0] === boardStates[1][1] &&
      boardStates[0][0] === boardStates[2][2]
    ) {
      return getPlayerOfToken(boardStates[0][0]);
    }
    // check anti-diagonal
    if (
      boardStates[0][2] !== "" &&
      boardStates[0][2] === boardStates[1][1] &&
      boardStates[0][2] === boardStates[2][0]
    ) {
      return getPlayerOfToken(boardStates[0][2]);
    }
    // check all rows
    for (let i = 0; i < boardStates.length; i++) {
      if (
        boardStates[i][0] !== "" &&
        boardStates[i][0] === boardStates[i][1] &&
        boardStates[i][0] === boardStates[i][2]
      )
        return getPlayerOfToken(boardStates[i][0]);
    }
    // check all cols
    for (let i = 0; i < boardStates.length; i++) {
      if (
        boardStates[0][i] !== "" &&
        boardStates[0][i] === boardStates[1][i] &&
        boardStates[0][i] === boardStates[2][i]
      )
        return getPlayerOfToken(boardStates[0][i]);
    }
    // check if draw
    for (let i = 0; i < boardStates.length; i++) {
      for (let j = 0; j < boardStates.length; j++) {
        if (boardStates[i][j] === "") return false;
      }
    }
    return "DRAW";
  };

  const getPlayerOfToken = (token) => {
    return players.find((player) => player.token === token);
  };

  const newGame = () => {
    gameboard.resetBoard();
    currentPlayer = players[0];
  };

  const reset = () => {
    newGame();
    players.forEach((p) => {
      p.score = 0;
    });
  };

  printTurn();

  return {
    playTurn,
    getPlayers,
    getCurrentPlayer,
    getBoard: gameboard.getBoard,
    newGame,
    reset,
  };
}

function screenManager() {
  const game = GameManager();
  const playerListDiv = document.querySelector(".player-list");
  const turnDiv = document.querySelector(".turn");
  const boardDiv = document.querySelector(".board");
  const resultDiv = document.querySelector(".result");
  const playAgainBtn = document.querySelector(".btn--play-again");
  const resetBtn = document.querySelector(".btn--reset");

  const setUpPlayerList = () => {
    const players = game.getPlayers();

    playerListDiv.textContent = "";

    const player1 = document.createElement("li");
    const player2 = document.createElement("li");

    player1.textContent = `${players[0].name} (${players[0].id})`;
    player2.textContent = `${players[1].name} (${players[1].id})`;

    player1.classList.add("player", "p1");
    player2.classList.add("player", "p2");

    playerListDiv.appendChild(player1);
    playerListDiv.append("vs");
    playerListDiv.appendChild(player2);
  };

  const updateScreen = () => {
    boardDiv.textContent = "";

    const board = game.getBoard();
    const currentPlayer = game.getCurrentPlayer();

    // TODO: CHANGE innerHTML
    turnDiv.innerHTML = `It's <span class="player p${currentPlayer.id + 1}">${currentPlayer.name}</span>'s (<span class="player p${currentPlayer.id + 1}">${currentPlayer.token}</span>) turn`;

    board.forEach((row, rowIdx) => {
      row.forEach((cell, colIdx) => {
        const cellBtn = document.createElement("button");
        cellBtn.classList.add("cell");

        cellBtn.dataset.row = rowIdx;
        cellBtn.dataset.col = colIdx;

        const cellState = cell.getState();
        cellBtn.textContent = cellState;

        if (cellState === "O") cellBtn.classList.add("p1");
        else if (cellState === "X") cellBtn.classList.add("p2");

        boardDiv.appendChild(cellBtn);
      });
    });
  };

  const showResult = (winner) => {
    const players = game.getPlayers();
    const resultHeader = document.querySelector(".result--header");
    const p1Score = document.querySelector(".result--scores span.p1");
    const p2Score = document.querySelector(".result--scores span.p2");

    if (winner === "DRAW") {
      resultHeader.textContent = "Its a draw!";
    } else {
      const winnerName = document.createElement("span");
      winnerName.classList.add("player", winner.id === 0 ? "p1" : "p2");
      winnerName.textContent = winner.name;

      resultHeader.textContent = "";
      resultHeader.appendChild(winnerName);
      resultHeader.append(" Wins!");
    }

    p1Score.textContent = players[0].score;
    p2Score.textContent = players[1].score;

    resultDiv.open = true;
  };

  const closeResult = () => {
    resultDiv.open = false;
  };

  const clickBoardHandler = (e) => {
    const row = e.target.dataset.row;
    const col = e.target.dataset.col;

    if (!row && !col) return;

    const winnerToken = game.playTurn(row, col);
    updateScreen();
    if (winnerToken) showResult(winnerToken);
  };
  const playAgainHandler = (e) => {
    closeResult();
    game.newGame();
    updateScreen();
  };
  const resetHandler = (e) => {
    closeResult();
    game.reset();
    updateScreen();
  };

  boardDiv.addEventListener("click", clickBoardHandler);
  playAgainBtn.addEventListener("click", playAgainHandler);
  resetBtn.addEventListener("click", resetHandler);

  setUpPlayerList();
  updateScreen();
}

screenManager();

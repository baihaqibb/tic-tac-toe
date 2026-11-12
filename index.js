function Gameboard() {
  const rows = 3;
  const cols = 3;
  const board = [];

  for (let i = 0; i < rows; i++) {
    board[i] = [];
    for (let j = 0; j < cols; j++) {
      board[i].push(Cell());
    }
  }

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

  return { playCell, getBoard, printBoard };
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
    { id: 0, name: player1, token: "O" },
    { id: 1, name: player2, token: "X" },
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
  };

  const getPlayers = () => players;

  const getCurrentPlayer = () => currentPlayer;

  printTurn();

  return {
    playTurn,
    getPlayers,
    getCurrentPlayer,
    getBoard: gameboard.getBoard,
  };
}

function screenManager() {
  const game = GameManager();
  const playerListDiv = document.querySelector(".player-list");
  const turnDiv = document.querySelector(".turn");
  const boardDiv = document.querySelector(".board");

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

  const clickBoardHandler = (e) => {
    const row = e.target.dataset.row;
    const col = e.target.dataset.col;

    if (!row && !col) return;

    game.playTurn(row, col);
    updateScreen();
  };
  boardDiv.addEventListener("click", clickBoardHandler);

  setUpPlayerList();
  updateScreen();
}

screenManager();

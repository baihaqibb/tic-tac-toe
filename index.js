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
    { name: player1, token: "O" },
    { name: player2, token: "X" },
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

  const getActivePlayers = () => players;

  printTurn();

  return { playTurn, getActivePlayers };
}

const game = GameManager();

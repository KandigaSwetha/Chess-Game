const board = document.getElementById("chessboard");
let selectedSquare = null;

const initialBoard = [
  "♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜",
  "♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟",
  "", "", "", "", "", "", "", "",
  "", "", "", "", "", "", "", "",
  "", "", "", "", "", "", "", "",
  "", "", "", "", "", "", "", "",
  "♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙",
  "♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"
];

function createBoard() {
  board.innerHTML = "";
  for (let i = 0; i < 64; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.classList.add((Math.floor(i / 8) + i) % 2 === 0 ? "light" : "dark");
    square.textContent = initialBoard[i];
    square.dataset.index = i;

    square.addEventListener("click", () => handleClick(i));
    board.appendChild(square);
  }
}

function handleClick(index) {
  if (selectedSquare === null) {
    if (initialBoard[index] !== "") {
      selectedSquare = index;
    }
  } else {
    initialBoard[index] = initialBoard[selectedSquare];
    initialBoard[selectedSquare] = "";
    selectedSquare = null;
    createBoard();
  }
}

createBoard();

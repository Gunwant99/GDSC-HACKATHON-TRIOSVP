const board = document.getElementById('game-board');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restart');
let cells = [];
let currentPlayer = 'X';
let gameActive = true;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diagonals
];

function initBoard() {
    board.innerHTML = '';
    cells = [];
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = i;
        cell.addEventListener('click', handleCellClick);
        board.appendChild(cell);
        cells.push(cell);
    }
    currentPlayer = 'X';
    gameActive = true;
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function handleCellClick(e) {
    const idx = e.target.dataset.index;
    if (!gameActive || cells[idx].textContent) return;
    cells[idx].textContent = currentPlayer;
    if (checkWin(currentPlayer)) {
        statusText.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;
        highlightWin(currentPlayer);
    } else if (cells.every(cell => cell.textContent)) {
        statusText.textContent = "It's a draw!";
        gameActive = false;
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusText.textContent = `Player ${currentPlayer}'s turn`;
    }
}

function checkWin(player) {
    return winPatterns.some(pattern =>
        pattern.every(idx => cells[idx].textContent === player)
    );
}

function highlightWin(player) {
    winPatterns.forEach(pattern => {
        if (pattern.every(idx => cells[idx].textContent === player)) {
            pattern.forEach(idx => {
                cells[idx].style.background = '#c3aed6';
                cells[idx].style.color = '#fff';
            });
        }
    });
}

restartBtn.addEventListener('click', initBoard);

initBoard();

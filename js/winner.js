const DIRECTIONS = [[0, 1], [1, 0], [1, 1], [1, -1]]

// Gibt die vier Positionen [[row, col], ...] der Gewinnreihe zurück oder null.
export function findWinningLine (player, board) {
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      if (board[row][col] !== player) continue

      for (const [dr, dc] of DIRECTIONS) {
        const line = [0, 1, 2, 3].map((i) => [row + dr * i, col + dc * i])
        if (line.every(([r, c]) => board[r]?.[c] === player)) return line
      }
    }
  }
  return null
}

export const connect4Winner = (player, board) => findWinningLine(player, board) !== null

export const getWinner = (board) => ['r', 'b'].find((player) => connect4Winner(player, board)) ?? null

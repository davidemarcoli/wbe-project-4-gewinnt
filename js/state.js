export const ROWS = 6
export const COLS = 7

export const PLAYER_NAMES = { r: 'Rot', b: 'Blau' }

// state = { board: 6 Zeilen mit je 7 Felder ('' | 'r' | 'b'), next: 'r' | 'b' }
export const createInitialState = () => ({
  board: Array(ROWS).fill('').map(() => Array(COLS).fill('')),
  next: 'r',
})

export const setInList = (lst, idx, val) => [...lst.slice(0, idx), val, ...lst.slice(idx + 1)]

export const setInObj = (obj, attr, val) => ({ ...obj, [attr]: val })

export const lowestFreeRow = (board, col) => {
  for (let row = ROWS - 1; row >= 0; row--) {
    if (board[row][col] === '') return row
  }
  return -1
}

export const isBoardFull = (board) => board[0].every((field) => field !== '')

// Gibt null zurück, wenn die Spalte voll ist.
export const dropPiece = (state, col) => {
  const row = lowestFreeRow(state.board, col)
  if (row === -1) return null

  const newRow = setInList(state.board[row], col, state.next)
  const newBoard = setInList(state.board, row, newRow)
  const nextPlayer = state.next === 'r' ? 'b' : 'r'

  return setInObj(setInObj(state, 'board', newBoard), 'next', nextPlayer)
}

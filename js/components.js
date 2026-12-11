import { COLS, PLAYER_NAMES } from './state.js'

const PIECE_CLASS = { r: 'red', b: 'blue' }

export const Field = sjdon(({ type, highlight, onClick }) => {
  const className = highlight ? 'field win' : 'field'
  const piece = type ? [['div', { className: `piece ${PIECE_CLASS[type]}` }]] : []
  return ['div', { className, onClick }, ...piece]
})

export const Board = sjdon(({ board, winningLine, disabled, onColumnClick }) => {
  const isWinning = (row, col) => winningLine?.some(([r, c]) => r === row && c === col)

  const flatBoard = [].concat(...board)
  const fields = flatBoard.map((type, idx) => {
    const row = Math.floor(idx / COLS)
    const col = idx % COLS
    return [Field, { type, highlight: isWinning(row, col), onClick: () => onColumnClick(col) }]
  })

  return ['div', { className: disabled ? 'board finished' : 'board' }, ...fields]
})

export const Status = sjdon(({ next, winner, draw }) => {
  if (winner) return ['p', { className: 'status' }, chip(winner), `${PLAYER_NAMES[winner]} gewinnt!`]
  if (draw) return ['p', { className: 'status' }, 'Unentschieden!']
  return ['p', { className: 'status' }, chip(next), `${PLAYER_NAMES[next]} ist am Zug`]
})

const chip = (player) => ['span', { className: `chip ${PIECE_CLASS[player]}` }]

export const Controls = sjdon(({ canUndo, onUndo, onNewGame, onSave, onLoad }) => (
  ['div', { className: 'controls' },
    ['button', { className: 'undo', onClick: onUndo, disabled: !canUndo }, 'Rückgängig'],
    ['button', { onClick: onNewGame }, 'Neues Spiel'],
    ['button', { onClick: onSave }, 'Speichern'],
    ['button', { onClick: onLoad }, 'Laden'],
  ]
))

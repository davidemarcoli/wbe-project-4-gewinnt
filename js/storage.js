import { ROWS, COLS } from './state.js'

const STORAGE_KEY = 'vier-gewinnt'

const isValidState = (state) =>
  Array.isArray(state?.board) &&
  state.board.length === ROWS &&
  state.board.every((row) => Array.isArray(row) && row.length === COLS) &&
  ['r', 'b'].includes(state.next)

export function saveGame (state, stateSeq) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ state, stateSeq }))
}

export function loadGame () {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!isValidState(data?.state)) return null
    const stateSeq = Array.isArray(data.stateSeq) ? data.stateSeq.filter(isValidState) : []
    return { state: data.state, stateSeq }
  } catch {
    return null
  }
}

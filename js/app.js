import { createInitialState, dropPiece, isBoardFull } from './state.js'
import { findWinningLine, getWinner } from './winner.js'
import { saveGame, loadGame } from './storage.js'
import { Board, Controls, Status } from './components.js'

const { useState } = React

const App = sjdon(() => {
  const [state, setState] = useState(createInitialState)
  const [stateSeq, setStateSeq] = useState([]) // frühere Zustände für Undo
  const [message, setMessage] = useState('')

  const winner = getWinner(state.board)
  const winningLine = winner ? findWinningLine(winner, state.board) : null
  const draw = !winner && isBoardFull(state.board)
  const gameOver = Boolean(winner) || draw

  const play = (col) => {
    if (gameOver) return
    const newState = dropPiece(state, col)
    if (!newState) return
    setStateSeq([...stateSeq, state])
    setState(newState)
    setMessage('')
  }

  const undo = () => {
    if (stateSeq.length === 0) return
    setState(stateSeq[stateSeq.length - 1])
    setStateSeq(stateSeq.slice(0, -1))
    setMessage('')
  }

  const newGame = () => {
    setState(createInitialState())
    setStateSeq([])
    setMessage('')
  }

  const save = () => {
    saveGame(state, stateSeq)
    setMessage('Spielstand gespeichert.')
  }

  const load = () => {
    const saved = loadGame()
    if (!saved) {
      setMessage('Kein gespeicherter Spielstand vorhanden.')
      return
    }
    setState(saved.state)
    setStateSeq(saved.stateSeq)
    setMessage('Spielstand geladen.')
  }

  return (
    ['div', { className: 'app' },
      ['h1', 'Vier gewinnt'],
      [Status, { next: state.next, winner, draw }],
      [Board, { board: state.board, winningLine, disabled: gameOver, onColumnClick: play }],
      [Controls, { canUndo: stateSeq.length > 0, onUndo: undo, onNewGame: newGame, onSave: save, onLoad: load }],
      ['p', { className: 'message', 'aria-live': 'polite' }, message],
    ]
  )
})

const root = createRoot(document.getElementById('root'))
root.render(React.createElement(App))
